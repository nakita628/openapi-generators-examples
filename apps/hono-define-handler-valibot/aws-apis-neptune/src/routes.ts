import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DBClusterNotFoundFaultSchema = v.any()

export type DBClusterNotFoundFault = v.InferOutput<typeof DBClusterNotFoundFaultSchema>

export const DBClusterRoleAlreadyExistsFaultSchema = v.any()

export type DBClusterRoleAlreadyExistsFault = v.InferOutput<
  typeof DBClusterRoleAlreadyExistsFaultSchema
>

export const InvalidDBClusterStateFaultSchema = v.any()

export type InvalidDBClusterStateFault = v.InferOutput<typeof InvalidDBClusterStateFaultSchema>

export const DBClusterRoleQuotaExceededFaultSchema = v.any()

export type DBClusterRoleQuotaExceededFault = v.InferOutput<
  typeof DBClusterRoleQuotaExceededFaultSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const SourceIdsListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SourceIdsList = v.InferOutput<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type EventCategoriesList = v.InferOutput<typeof EventCategoriesListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const EventSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      CustomerAwsId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon customer account associated with the event notification subscription.',
          ),
        ),
      ]),
      CustSubscriptionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The event notification subscription Id.')),
      ]),
      SnsTopicArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The topic ARN of the event notification subscription.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that Neptune no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          ),
        ),
      ]),
      SubscriptionCreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the event notification subscription was created.')),
      ]),
      SourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source type for the event notification subscription.')),
      ]),
      SourceIdsList: v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of source IDs for the event notification subscription.'),
        ),
      ]),
      EventCategoriesList: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description('A list of event categories for the event notification subscription.'),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating if the subscription is enabled. True indicates the subscription is enabled.',
          ),
        ),
      ]),
      EventSubscriptionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the event subscription.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the results of a successful invocation of the <a>DescribeEventSubscriptions</a> action.',
  ),
)

export type EventSubscription = v.InferOutput<typeof EventSubscriptionSchema>

export const AddSourceIdentifierToSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type AddSourceIdentifierToSubscriptionResult = v.InferOutput<
  typeof AddSourceIdentifierToSubscriptionResultSchema
>

export const SubscriptionNotFoundFaultSchema = v.any()

export type SubscriptionNotFoundFault = v.InferOutput<typeof SubscriptionNotFoundFaultSchema>

export const SourceNotFoundFaultSchema = v.any()

export type SourceNotFoundFault = v.InferOutput<typeof SourceNotFoundFaultSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
    }),
  ),
  v.description('Metadata assigned to an Amazon Neptune resource consisting of a key-value pair.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = v.any()

export type DBInstanceNotFoundFault = v.InferOutput<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = v.any()

export type DBSnapshotNotFoundFault = v.InferOutput<typeof DBSnapshotNotFoundFaultSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const PendingMaintenanceActionSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of pending maintenance action that is available for the resource.',
          ),
        ),
      ]),
      AutoAppliedAfterDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
          ),
        ),
      ]),
      ForcedApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the maintenance action is automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
          ),
        ),
      ]),
      OptInStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the type of opt-in request that has been received for the resource.',
          ),
        ),
      ]),
      CurrentApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <a>ApplyPendingMaintenanceAction</a> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A description providing more detail about the maintenance action.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a pending maintenance action for a resource.'),
)

export type PendingMaintenanceAction = v.InferOutput<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = v.array(
  v.intersect([PendingMaintenanceActionSchema, v.any()]),
)

export type PendingMaintenanceActionDetails = v.InferOutput<
  typeof PendingMaintenanceActionDetailsSchema
>

export const ResourcePendingMaintenanceActionsSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the resource that has pending maintenance actions.'),
        ),
      ]),
      PendingMaintenanceActionDetails: v.intersect([
        PendingMaintenanceActionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list that provides details about the pending maintenance actions for the resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the pending maintenance actions for a resource.'),
)

export type ResourcePendingMaintenanceActions = v.InferOutput<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResultSchema = v.partial(
  v.object({ ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema }),
)

export type ApplyPendingMaintenanceActionResult = v.InferOutput<
  typeof ApplyPendingMaintenanceActionResultSchema
>

export const ResourceNotFoundFaultSchema = v.any()

export type ResourceNotFoundFault = v.InferOutput<typeof ResourceNotFoundFaultSchema>

export const DBClusterParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the name of the DB cluster parameter group.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the name of the DB parameter group family that this DB cluster parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the customer-specified description for this DB cluster parameter group.',
          ),
        ),
      ]),
      DBClusterParameterGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the DB cluster parameter group.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune DB cluster parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBClusterParameterGroups</a> action.</p>',
  ),
)

export type DBClusterParameterGroup = v.InferOutput<typeof DBClusterParameterGroupSchema>

export const CopyDBClusterParameterGroupResultSchema = v.partial(
  v.object({ DBClusterParameterGroup: DBClusterParameterGroupSchema }),
)

export type CopyDBClusterParameterGroupResult = v.InferOutput<
  typeof CopyDBClusterParameterGroupResultSchema
>

export const DBParameterGroupNotFoundFaultSchema = v.any()

export type DBParameterGroupNotFoundFault = v.InferOutput<
  typeof DBParameterGroupNotFoundFaultSchema
>

export const DBParameterGroupQuotaExceededFaultSchema = v.any()

export type DBParameterGroupQuotaExceededFault = v.InferOutput<
  typeof DBParameterGroupQuotaExceededFaultSchema
>

export const DBParameterGroupAlreadyExistsFaultSchema = v.any()

export type DBParameterGroupAlreadyExistsFault = v.InferOutput<
  typeof DBParameterGroupAlreadyExistsFaultSchema
>

export const AvailabilityZonesSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AvailabilityZones = v.InferOutput<typeof AvailabilityZonesSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DBClusterSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the list of EC2 Availability Zones that instances in the DB cluster snapshot can be restored in.',
          ),
        ),
      ]),
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.</p> <p>After you restore a DB cluster using a <code>DBClusterSnapshotIdentifier</code>, you must specify the same <code>DBClusterSnapshotIdentifier</code> for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.</p> <p>However, if you don't specify the <code>DBClusterSnapshotIdentifier</code>, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the <code>DBClusterSnapshotIdentifier</code>, and the original DB cluster is deleted.</p>",
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created from.',
          ),
        ),
      ]),
      SnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the database engine.')),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the allocated storage size in gibibytes (GiB).')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of this DB cluster snapshot.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that the DB cluster was listening on at the time of the snapshot.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the VPC ID associated with the DB cluster snapshot.'),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the version of the database engine for this DB cluster snapshot.',
          ),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the license model information for this DB cluster snapshot.'),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the type of the DB cluster snapshot.')),
      ]),
      PercentProgress: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the percentage of the estimated data that has been transferred.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the DB cluster snapshot is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster snapshot.',
          ),
        ),
      ]),
      DBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the DB cluster snapshot.'),
        ),
      ]),
      SourceDBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource Name (ARN) for the source DB cluster snapshot, otherwise, a null value.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details for an Amazon Neptune DB cluster snapshot</p> <p>This data type is used as a response element in the <a>DescribeDBClusterSnapshots</a> action.</p>',
  ),
)

export type DBClusterSnapshot = v.InferOutput<typeof DBClusterSnapshotSchema>

export const CopyDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type CopyDBClusterSnapshotResult = v.InferOutput<typeof CopyDBClusterSnapshotResultSchema>

export const DBClusterSnapshotAlreadyExistsFaultSchema = v.any()

export type DBClusterSnapshotAlreadyExistsFault = v.InferOutput<
  typeof DBClusterSnapshotAlreadyExistsFaultSchema
>

export const DBClusterSnapshotNotFoundFaultSchema = v.any()

export type DBClusterSnapshotNotFoundFault = v.InferOutput<
  typeof DBClusterSnapshotNotFoundFaultSchema
>

export const InvalidDBClusterSnapshotStateFaultSchema = v.any()

export type InvalidDBClusterSnapshotStateFault = v.InferOutput<
  typeof InvalidDBClusterSnapshotStateFaultSchema
>

export const SnapshotQuotaExceededFaultSchema = v.any()

export type SnapshotQuotaExceededFault = v.InferOutput<typeof SnapshotQuotaExceededFaultSchema>

export const KMSKeyNotAccessibleFaultSchema = v.any()

export type KMSKeyNotAccessibleFault = v.InferOutput<typeof KMSKeyNotAccessibleFaultSchema>

export const DBParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the name of the DB parameter group.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the name of the DB parameter group family that this DB parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the customer-specified description for this DB parameter group.'),
        ),
      ]),
      DBParameterGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the DB parameter group.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune DB parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBParameterGroups</a> action.</p>',
  ),
)

export type DBParameterGroup = v.InferOutput<typeof DBParameterGroupSchema>

export const CopyDBParameterGroupResultSchema = v.partial(
  v.object({ DBParameterGroup: DBParameterGroupSchema }),
)

export type CopyDBParameterGroupResult = v.InferOutput<typeof CopyDBParameterGroupResultSchema>

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptional = v.InferOutput<typeof IntegerOptionalSchema>

export const DBClusterOptionGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterOptionGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
    }),
  ),
  v.description('Not supported by Neptune.'),
)

export type DBClusterOptionGroupStatus = v.InferOutput<typeof DBClusterOptionGroupStatusSchema>

export const DBClusterOptionGroupMembershipsSchema = v.array(
  v.intersect([DBClusterOptionGroupStatusSchema, v.any()]),
)

export type DBClusterOptionGroupMemberships = v.InferOutput<
  typeof DBClusterOptionGroupMembershipsSchema
>

export const ReadReplicaIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ReadReplicaIdentifierList = v.InferOutput<typeof ReadReplicaIdentifierListSchema>

export const DBClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the instance identifier for this member of the DB cluster.'),
        ),
      ]),
      IsClusterWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value that is <code>true</code> if the cluster member is the primary instance for the DB cluster and <code>false</code> otherwise.',
          ),
        ),
      ]),
      DBClusterParameterGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the DB cluster parameter group for this member of the DB cluster.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an instance that is part of a DB cluster.'),
)

export type DBClusterMember = v.InferOutput<typeof DBClusterMemberSchema>

export const DBClusterMemberListSchema = v.array(v.intersect([DBClusterMemberSchema, v.any()]))

export type DBClusterMemberList = v.InferOutput<typeof DBClusterMemberListSchema>

export const VpcSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      VpcSecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VPC security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the VPC security group.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element for queries on VPC security group membership.',
  ),
)

export type VpcSecurityGroupMembership = v.InferOutput<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = v.array(
  v.intersect([VpcSecurityGroupMembershipSchema, v.any()]),
)

export type VpcSecurityGroupMembershipList = v.InferOutput<
  typeof VpcSecurityGroupMembershipListSchema
>

export const DBClusterRoleSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon services on your behalf.</p> </li> </ul>',
          ),
        ),
      ]),
      FeatureName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the feature associated with the Amazon Identity and Access Management (IAM) role. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an Amazon Identity and Access Management (IAM) role that is associated with a DB cluster.',
  ),
)

export type DBClusterRole = v.InferOutput<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = v.array(v.intersect([DBClusterRoleSchema, v.any()]))

export type DBClusterRoles = v.InferOutput<typeof DBClusterRolesSchema>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptional = v.InferOutput<typeof BooleanOptionalSchema>

export const LogTypeListSchema = v.array(StringSchema)

export type LogTypeList = v.InferOutput<typeof LogTypeListSchema>

export const PendingCloudwatchLogsExportsSchema = v.pipe(
  v.partial(
    v.object({
      LogTypesToEnable: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
          ),
        ),
      ]),
      LogTypesToDisable: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Log types that are in the process of being enabled. After they are enabled, these log types are exported to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
  ),
)

export type PendingCloudwatchLogsExports = v.InferOutput<typeof PendingCloudwatchLogsExportsSchema>

export const ClusterPendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      PendingCloudwatchLogsExports: v.intersect([
        PendingCloudwatchLogsExportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DBClusterIdentifier value for the DB cluster.')),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine version.')),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which automatic DB snapshots are retained.'),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The allocated storage size in gibibytes (GiB) for database engines. For Neptune, <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Provisioned IOPS (I/O operations per second) value. This setting is only for non-Aurora Multi-AZ DB clusters.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  ),
)

export type ClusterPendingModifiedValues = v.InferOutput<typeof ClusterPendingModifiedValuesSchema>

export const DoubleOptionalSchema = v.number()

export type DoubleOptional = v.InferOutput<typeof DoubleOptionalSchema>

export const ServerlessV2ScalingConfigurationInfoSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Shows the scaling configuration for a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  ),
)

export type ServerlessV2ScalingConfigurationInfo = v.InferOutput<
  typeof ServerlessV2ScalingConfigurationInfoSchema
>

export const GlobalClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type GlobalClusterIdentifier = v.InferOutput<typeof GlobalClusterIdentifierSchema>

export const DBClusterSchema = v.pipe(
  v.partial(
    v.object({
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size is not fixed, but instead automatically adjusts as needed.',
          ),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days for which automatic DB snapshots are retained.',
          ),
        ),
      ]),
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the initial database of this DB cluster that was provided at create time, if one was specified when the DB cluster was created. This same name is returned for the life of the DB cluster.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
          ),
        ),
      ]),
      DBClusterParameterGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the DB cluster parameter group for the DB cluster.'),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this DB cluster.')),
      ]),
      PercentProgress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the progress of the operation as a percentage.')),
      ]),
      EarliestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the earliest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection endpoint for the primary instance of the DB cluster.',
          ),
        ),
      ]),
      ReaderEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Read Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Neptune distributes the connection requests among the Read Replicas in the DB cluster. This functionality can help balance your read workload across multiple Read Replicas in your DB cluster.</p> <p>If a failover occurs, and the Read Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Read Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the DB cluster has instances in multiple Availability Zones.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the name of the database engine to be used for this DB cluster.'),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      LatestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the latest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the port that the database engine is listening on.'),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      DBClusterOptionGroupMemberships: v.intersect([
        DBClusterOptionGroupMembershipsSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      ReplicationSourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      ReadReplicaIdentifiers: v.intersect([
        ReadReplicaIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more identifiers of the Read Replicas associated with this DB cluster.',
          ),
        ),
      ]),
      DBClusterMembers: v.intersect([
        DBClusterMemberListSchema,
        v.pipe(
          v.any(),
          v.description('Provides the list of instances that make up the DB cluster.'),
        ),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description('Provides a list of VPC security groups that the DB cluster belongs to.'),
        ),
      ]),
      HostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the DB cluster is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster.',
          ),
        ),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB cluster is accessed.',
          ),
        ),
      ]),
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB cluster.')),
      ]),
      AssociatedRoles: v.intersect([
        DBClusterRolesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of the Amazon Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon services on your behalf.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
      CloneGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Identifies the clone group to which the DB cluster is associated.'),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      CopyTagsToSnapshot: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
          ),
        ),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of log types that this DB cluster is configured to export to CloudWatch Logs.',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        ClusterPendingModifiedValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
          ),
        ),
      ]),
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
          ),
        ),
      ]),
      CrossAccountClone: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, the DB cluster can be cloned across accounts.',
          ),
        ),
      ]),
      AutomaticRestartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('Time at which the DB cluster will be automatically restarted.'),
        ),
      ]),
      ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationInfoSchema,
      GlobalClusterIdentifier: v.intersect([
        GlobalClusterIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune DB cluster.</p> <p>This data type is used as a response element in the <a>DescribeDBClusters</a> action.</p>',
  ),
)

export type DBCluster = v.InferOutput<typeof DBClusterSchema>

export const CreateDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type CreateDBClusterResult = v.InferOutput<typeof CreateDBClusterResultSchema>

export const DBClusterAlreadyExistsFaultSchema = v.any()

export type DBClusterAlreadyExistsFault = v.InferOutput<typeof DBClusterAlreadyExistsFaultSchema>

export const InsufficientStorageClusterCapacityFaultSchema = v.any()

export type InsufficientStorageClusterCapacityFault = v.InferOutput<
  typeof InsufficientStorageClusterCapacityFaultSchema
>

export const DBClusterQuotaExceededFaultSchema = v.any()

export type DBClusterQuotaExceededFault = v.InferOutput<typeof DBClusterQuotaExceededFaultSchema>

export const StorageQuotaExceededFaultSchema = v.any()

export type StorageQuotaExceededFault = v.InferOutput<typeof StorageQuotaExceededFaultSchema>

export const DBSubnetGroupNotFoundFaultSchema = v.any()

export type DBSubnetGroupNotFoundFault = v.InferOutput<typeof DBSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = v.any()

export type InvalidVPCNetworkStateFault = v.InferOutput<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidDBSubnetGroupStateFaultSchema = v.any()

export type InvalidDBSubnetGroupStateFault = v.InferOutput<
  typeof InvalidDBSubnetGroupStateFaultSchema
>

export const InvalidSubnetSchema = v.any()

export type InvalidSubnet = v.InferOutput<typeof InvalidSubnetSchema>

export const InvalidDBInstanceStateFaultSchema = v.any()

export type InvalidDBInstanceStateFault = v.InferOutput<typeof InvalidDBInstanceStateFaultSchema>

export const DBClusterParameterGroupNotFoundFaultSchema = v.any()

export type DBClusterParameterGroupNotFoundFault = v.InferOutput<
  typeof DBClusterParameterGroupNotFoundFaultSchema
>

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = v.any()

export type DBSubnetGroupDoesNotCoverEnoughAZs = v.InferOutput<
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const GlobalClusterNotFoundFaultSchema = v.any()

export type GlobalClusterNotFoundFault = v.InferOutput<typeof GlobalClusterNotFoundFaultSchema>

export const InvalidGlobalClusterStateFaultSchema = v.any()

export type InvalidGlobalClusterStateFault = v.InferOutput<
  typeof InvalidGlobalClusterStateFaultSchema
>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const CreateDBClusterEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterEndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterEndpointResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          ),
        ),
      ]),
      CustomEndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          ),
        ),
      ]),
      StaticMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of DB instance identifiers that are part of the custom endpoint group.',
          ),
        ),
      ]),
      ExcludedMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          ),
        ),
      ]),
      DBClusterEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  ),
)

export type CreateDBClusterEndpointOutput = v.InferOutput<
  typeof CreateDBClusterEndpointOutputSchema
>

export const DBClusterEndpointQuotaExceededFaultSchema = v.any()

export type DBClusterEndpointQuotaExceededFault = v.InferOutput<
  typeof DBClusterEndpointQuotaExceededFaultSchema
>

export const DBClusterEndpointAlreadyExistsFaultSchema = v.any()

export type DBClusterEndpointAlreadyExistsFault = v.InferOutput<
  typeof DBClusterEndpointAlreadyExistsFaultSchema
>

export const CreateDBClusterParameterGroupResultSchema = v.partial(
  v.object({ DBClusterParameterGroup: DBClusterParameterGroupSchema }),
)

export type CreateDBClusterParameterGroupResult = v.InferOutput<
  typeof CreateDBClusterParameterGroupResultSchema
>

export const CreateDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type CreateDBClusterSnapshotResult = v.InferOutput<
  typeof CreateDBClusterSnapshotResultSchema
>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the DNS address of the DB instance.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the port that the database engine is listening on.'),
        ),
      ]),
      HostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies a connection endpoint.</p> <p>For the data structure that represents Amazon Neptune DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const DBSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      DBSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the DB security group.')),
      ]),
    }),
  ),
  v.description('Specifies membership in a designated DB security group.'),
)

export type DBSecurityGroupMembership = v.InferOutput<typeof DBSecurityGroupMembershipSchema>

export const DBSecurityGroupMembershipListSchema = v.array(
  v.intersect([DBSecurityGroupMembershipSchema, v.any()]),
)

export type DBSecurityGroupMembershipList = v.InferOutput<
  typeof DBSecurityGroupMembershipListSchema
>

export const DBParameterGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DP parameter group.')),
      ]),
      ParameterApplyStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of parameter updates.')),
      ]),
    }),
  ),
  v.description(
    '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <a>CreateDBInstance</a> </p> </li> <li> <p> <a>DeleteDBInstance</a> </p> </li> <li> <p> <a>ModifyDBInstance</a> </p> </li> <li> <p> <a>RebootDBInstance</a> </p> </li> </ul>',
  ),
)

export type DBParameterGroupStatus = v.InferOutput<typeof DBParameterGroupStatusSchema>

export const DBParameterGroupStatusListSchema = v.array(
  v.intersect([DBParameterGroupStatusSchema, v.any()]),
)

export type DBParameterGroupStatusList = v.InferOutput<typeof DBParameterGroupStatusListSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the availability zone.')),
      ]),
    }),
  ),
  v.description('Specifies an Availability Zone.'),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the identifier of the subnet.')),
      ]),
      SubnetAvailabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the EC2 Availability Zone that the subnet is in.'),
        ),
      ]),
      SubnetStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of the subnet.')),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies a subnet.</p> <p> This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  ),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(v.intersect([SubnetSchema, v.any()]))

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const DBSubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB subnet group.')),
      ]),
      DBSubnetGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the description of the DB subnet group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VpcId of the DB subnet group.')),
      ]),
      SubnetGroupStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the status of the DB subnet group.')),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(v.any(), v.description(' Contains a list of <a>Subnet</a> elements.')),
      ]),
      DBSubnetGroupArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB subnet group.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune DB subnet group.</p> <p>This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  ),
)

export type DBSubnetGroup = v.InferOutput<typeof DBSubnetGroupSchema>

export const PendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>DBInstanceClass</code> for the DB instance that will be applied or is currently being applied.',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>AllocatedStorage</code> size for the DB instance that will be applied or is currently being applied.',
          ),
        ),
      ]),
      MasterUserPassword: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Specifies the pending port for the DB instance.')),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the pending number of days for which automated backups are retained.',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that the Single-AZ DB instance is to change to a Multi-AZ deployment.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the new Provisioned IOPS value for the DB instance that will be applied or is currently being applied.',
          ),
        ),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>DBInstanceIdentifier</code> for the DB instance that will be applied or is currently being applied.',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the storage type to be associated with the DB instance.'),
        ),
      ]),
      CACertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the identifier of the CA certificate for the DB instance.'),
        ),
      ]),
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new DB subnet group for the DB instance.')),
      ]),
      PendingCloudwatchLogsExports: v.intersect([
        PendingCloudwatchLogsExportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' This data type is used as a response element in the <a>ModifyDBInstance</a> action.',
  ),
)

export type PendingModifiedValues = v.InferOutput<typeof PendingModifiedValuesSchema>

export const ReadReplicaDBInstanceIdentifierListSchema = v.array(
  v.intersect([StringSchema, v.any()]),
)

export type ReadReplicaDBInstanceIdentifierList = v.InferOutput<
  typeof ReadReplicaDBInstanceIdentifierListSchema
>

export const ReadReplicaDBClusterIdentifierListSchema = v.array(
  v.intersect([StringSchema, v.any()]),
)

export type ReadReplicaDBClusterIdentifierList = v.InferOutput<
  typeof ReadReplicaDBClusterIdentifierListSchema
>

export const OptionGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
    }),
  ),
  v.description('Not supported by Neptune.'),
)

export type OptionGroupMembership = v.InferOutput<typeof OptionGroupMembershipSchema>

export const OptionGroupMembershipListSchema = v.array(
  v.intersect([OptionGroupMembershipSchema, v.any()]),
)

export type OptionGroupMembershipList = v.InferOutput<typeof OptionGroupMembershipListSchema>

export const DBInstanceStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      StatusType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This value is currently "read replication."')),
      ]),
      Normal: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value that is true if the instance is operating normally, or false if the instance is in an error state.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the DB instance. For a StatusType of read replica, the values can be replicating, error, stopped, or terminated.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of the error if there is an error for the instance. If the instance is not in an error state, this value is blank.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides a list of status information for a DB instance.'),
)

export type DBInstanceStatusInfo = v.InferOutput<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = v.array(
  v.intersect([DBInstanceStatusInfoSchema, v.any()]),
)

export type DBInstanceStatusInfoList = v.InferOutput<typeof DBInstanceStatusInfoListSchema>

export const DomainMembershipSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the Active Directory Domain.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the DB instance's Active Directory Domain membership, such as joined, pending-join, failed etc).",
          ),
        ),
      ]),
      FQDN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name of the Active Directory Domain.'),
        ),
      ]),
      IAMRoleName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IAM role to be used when making API calls to the Directory Service.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An Active Directory Domain membership record associated with a DB instance.'),
)

export type DomainMembership = v.InferOutput<typeof DomainMembershipSchema>

export const DomainMembershipListSchema = v.array(v.intersect([DomainMembershipSchema, v.any()]))

export type DomainMembershipList = v.InferOutput<typeof DomainMembershipListSchema>

export const DBInstanceSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
          ),
        ),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the compute and memory capacity class of the DB instance.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the name of the database engine to be used for this DB instance.',
          ),
        ),
      ]),
      DBInstanceStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this database.')),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      DBName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The database name.'))]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('Specifies the connection endpoint.')),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Not supported by Neptune.')),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Provides the date and time the DB instance was created.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days for which automatic DB snapshots are retained.',
          ),
        ),
      ]),
      DBSecurityGroups: v.intersect([
        DBSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides List of DB security group elements containing only <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
          ),
        ),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of VPC security group elements that the DB instance belongs to.',
          ),
        ),
      ]),
      DBParameterGroups: v.intersect([
        DBParameterGroupStatusListSchema,
        v.pipe(
          v.any(),
          v.description('Provides the list of DB parameter groups applied to this DB instance.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the Availability Zone the DB instance is located in.',
          ),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        DBSubnetGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information on the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        PendingModifiedValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that changes to the DB instance are pending. This element is only included when changes are pending. Specific changes are identified by subelements.',
          ),
        ),
      ]),
      LatestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the latest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies if the DB instance is a Multi-AZ deployment.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that minor version patches are applied automatically.'),
        ),
      ]),
      ReadReplicaSourceDBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the identifier of the source DB instance if this DB instance is a Read Replica.',
          ),
        ),
      ]),
      ReadReplicaDBInstanceIdentifiers: v.intersect([
        ReadReplicaDBInstanceIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more identifiers of the Read Replicas associated with this DB instance.',
          ),
        ),
      ]),
      ReadReplicaDBClusterIdentifiers: v.intersect([
        ReadReplicaDBClusterIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more identifiers of DB clusters that are Read Replicas of this DB instance.',
          ),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('License model information for this DB instance.')),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the Provisioned IOPS (I/O operations per second) value.'),
        ),
      ]),
      OptionGroupMemberships: v.intersect([
        OptionGroupMembershipListSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      SecondaryAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, specifies the name of the secondary Availability Zone for a DB instance with multi-AZ support.',
          ),
        ),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('This flag should no longer be used.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      StatusInfos: v.intersect([
        DBInstanceStatusInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a Read Replica. If the instance is not a Read Replica, this is blank.',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the storage type associated with DB instance.')),
      ]),
      TdeCredentialArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN from the key store with which the instance is associated for TDE encryption.',
          ),
        ),
      ]),
      DbInstancePort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Not supported: The encryption for DB instances is managed by the DB cluster.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Not supported: The encryption for DB instances is managed by the DB cluster.',
          ),
        ),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB instance is accessed.',
          ),
        ),
      ]),
      CACertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the CA certificate for this DB instance.'),
        ),
      ]),
      DomainMemberships: v.intersect([
        DomainMembershipListSchema,
        v.pipe(v.any(), v.description('Not supported')),
      ]),
      CopyTagsToSnapshot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether tags are copied from the DB instance to snapshots of the DB instance.',
          ),
        ),
      ]),
      MonitoringInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance.',
          ),
        ),
      ]),
      EnhancedMonitoringResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the Enhanced Monitoring metrics data for the DB instance.',
          ),
        ),
      ]),
      MonitoringRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN for the IAM role that permits Neptune to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance. ',
          ),
        ),
      ]),
      DBInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB instance.')),
      ]),
      Timezone: v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported.'))]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if Amazon Identity and Access Management (IAM) authentication is enabled, and otherwise false.',
          ),
        ),
      ]),
      PerformanceInsightsEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      PerformanceInsightsKMSKeyId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of log types that this DB instance is configured to export to CloudWatch Logs.',
          ),
        ),
      ]),
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether or not the DB instance has deletion protection enabled. The instance can\'t be deleted when deletion protection is enabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune DB instance.</p> <p>This data type is used as a response element in the <a>DescribeDBInstances</a> action.</p>',
  ),
)

export type DBInstance = v.InferOutput<typeof DBInstanceSchema>

export const CreateDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type CreateDBInstanceResult = v.InferOutput<typeof CreateDBInstanceResultSchema>

export const DBInstanceAlreadyExistsFaultSchema = v.any()

export type DBInstanceAlreadyExistsFault = v.InferOutput<typeof DBInstanceAlreadyExistsFaultSchema>

export const InsufficientDBInstanceCapacityFaultSchema = v.any()

export type InsufficientDBInstanceCapacityFault = v.InferOutput<
  typeof InsufficientDBInstanceCapacityFaultSchema
>

export const DBSecurityGroupNotFoundFaultSchema = v.any()

export type DBSecurityGroupNotFoundFault = v.InferOutput<typeof DBSecurityGroupNotFoundFaultSchema>

export const InstanceQuotaExceededFaultSchema = v.any()

export type InstanceQuotaExceededFault = v.InferOutput<typeof InstanceQuotaExceededFaultSchema>

export const ProvisionedIopsNotAvailableInAZFaultSchema = v.any()

export type ProvisionedIopsNotAvailableInAZFault = v.InferOutput<
  typeof ProvisionedIopsNotAvailableInAZFaultSchema
>

export const OptionGroupNotFoundFaultSchema = v.any()

export type OptionGroupNotFoundFault = v.InferOutput<typeof OptionGroupNotFoundFaultSchema>

export const StorageTypeNotSupportedFaultSchema = v.any()

export type StorageTypeNotSupportedFault = v.InferOutput<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = v.any()

export type AuthorizationNotFoundFault = v.InferOutput<typeof AuthorizationNotFoundFaultSchema>

export const DomainNotFoundFaultSchema = v.any()

export type DomainNotFoundFault = v.InferOutput<typeof DomainNotFoundFaultSchema>

export const CreateDBParameterGroupResultSchema = v.partial(
  v.object({ DBParameterGroup: DBParameterGroupSchema }),
)

export type CreateDBParameterGroupResult = v.InferOutput<typeof CreateDBParameterGroupResultSchema>

export const CreateDBSubnetGroupResultSchema = v.partial(
  v.object({ DBSubnetGroup: DBSubnetGroupSchema }),
)

export type CreateDBSubnetGroupResult = v.InferOutput<typeof CreateDBSubnetGroupResultSchema>

export const DBSubnetGroupAlreadyExistsFaultSchema = v.any()

export type DBSubnetGroupAlreadyExistsFault = v.InferOutput<
  typeof DBSubnetGroupAlreadyExistsFaultSchema
>

export const DBSubnetGroupQuotaExceededFaultSchema = v.any()

export type DBSubnetGroupQuotaExceededFault = v.InferOutput<
  typeof DBSubnetGroupQuotaExceededFaultSchema
>

export const DBSubnetQuotaExceededFaultSchema = v.any()

export type DBSubnetQuotaExceededFault = v.InferOutput<typeof DBSubnetQuotaExceededFaultSchema>

export const CreateEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type CreateEventSubscriptionResult = v.InferOutput<
  typeof CreateEventSubscriptionResultSchema
>

export const EventSubscriptionQuotaExceededFaultSchema = v.any()

export type EventSubscriptionQuotaExceededFault = v.InferOutput<
  typeof EventSubscriptionQuotaExceededFaultSchema
>

export const SubscriptionAlreadyExistFaultSchema = v.any()

export type SubscriptionAlreadyExistFault = v.InferOutput<
  typeof SubscriptionAlreadyExistFaultSchema
>

export const SNSInvalidTopicFaultSchema = v.any()

export type SNSInvalidTopicFault = v.InferOutput<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = v.any()

export type SNSNoAuthorizationFault = v.InferOutput<typeof SNSNoAuthorizationFaultSchema>

export const SNSTopicArnNotFoundFaultSchema = v.any()

export type SNSTopicArnNotFoundFault = v.InferOutput<typeof SNSTopicArnNotFoundFaultSchema>

export const SubscriptionCategoryNotFoundFaultSchema = v.any()

export type SubscriptionCategoryNotFoundFault = v.InferOutput<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const ReadersArnListSchema = v.array(StringSchema)

export type ReadersArnList = v.InferOutput<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) for each Neptune cluster. '),
        ),
      ]),
      Readers: v.intersect([
        ReadersArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Neptune global database. ',
          ),
        ),
      ]),
      IsWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether the Neptune cluster is the primary cluster (that is, has read-write capability) for the Neptune global database with which it is associated. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' A data structure with information about any primary and secondary clusters associated with an Neptune global database. ',
  ),
)

export type GlobalClusterMember = v.InferOutput<typeof GlobalClusterMemberSchema>

export const GlobalClusterMemberListSchema = v.array(
  v.intersect([GlobalClusterMemberSchema, v.any()]),
)

export type GlobalClusterMemberList = v.InferOutput<typeof GlobalClusterMemberListSchema>

export const GlobalClusterSchema = v.pipe(
  v.partial(
    v.object({
      GlobalClusterIdentifier: v.intersect([
        GlobalClusterIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
          ),
        ),
      ]),
      GlobalClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An immutable identifier for the global database that is unique within in all regions. This identifier is found in CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
          ),
        ),
      ]),
      GlobalClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the global database.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this global database.')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Neptune database engine used by the global database (<code>"neptune"</code>).',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Neptune engine version used by the global database.')),
      ]),
      StorageEncrypted: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('The storage encryption setting for the global database.')),
      ]),
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('The deletion protection setting for the global database.')),
      ]),
      GlobalClusterMembers: v.intersect([
        GlobalClusterMemberListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of cluster ARNs and instance ARNs for all the DB clusters that are part of the global database.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Neptune global database.</p> <p>This data type is used as a response element for the <a>CreateGlobalCluster</a>, <a>DescribeGlobalClusters</a>, <a>ModifyGlobalCluster</a>, <a>DeleteGlobalCluster</a>, <a>FailoverGlobalCluster</a>, and <a>RemoveFromGlobalCluster</a> actions.</p>',
  ),
)

export type GlobalCluster = v.InferOutput<typeof GlobalClusterSchema>

export const CreateGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type CreateGlobalClusterResult = v.InferOutput<typeof CreateGlobalClusterResultSchema>

export const GlobalClusterAlreadyExistsFaultSchema = v.any()

export type GlobalClusterAlreadyExistsFault = v.InferOutput<
  typeof GlobalClusterAlreadyExistsFaultSchema
>

export const GlobalClusterQuotaExceededFaultSchema = v.any()

export type GlobalClusterQuotaExceededFault = v.InferOutput<
  typeof GlobalClusterQuotaExceededFaultSchema
>

export const DeleteDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type DeleteDBClusterResult = v.InferOutput<typeof DeleteDBClusterResultSchema>

export const DeleteDBClusterEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterEndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterEndpointResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          ),
        ),
      ]),
      CustomEndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          ),
        ),
      ]),
      StaticMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of DB instance identifiers that are part of the custom endpoint group.',
          ),
        ),
      ]),
      ExcludedMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          ),
        ),
      ]),
      DBClusterEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  ),
)

export type DeleteDBClusterEndpointOutput = v.InferOutput<
  typeof DeleteDBClusterEndpointOutputSchema
>

export const InvalidDBClusterEndpointStateFaultSchema = v.any()

export type InvalidDBClusterEndpointStateFault = v.InferOutput<
  typeof InvalidDBClusterEndpointStateFaultSchema
>

export const DBClusterEndpointNotFoundFaultSchema = v.any()

export type DBClusterEndpointNotFoundFault = v.InferOutput<
  typeof DBClusterEndpointNotFoundFaultSchema
>

export const InvalidDBParameterGroupStateFaultSchema = v.any()

export type InvalidDBParameterGroupStateFault = v.InferOutput<
  typeof InvalidDBParameterGroupStateFaultSchema
>

export const DeleteDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type DeleteDBClusterSnapshotResult = v.InferOutput<
  typeof DeleteDBClusterSnapshotResultSchema
>

export const DeleteDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type DeleteDBInstanceResult = v.InferOutput<typeof DeleteDBInstanceResultSchema>

export const DBSnapshotAlreadyExistsFaultSchema = v.any()

export type DBSnapshotAlreadyExistsFault = v.InferOutput<typeof DBSnapshotAlreadyExistsFaultSchema>

export const InvalidDBSubnetStateFaultSchema = v.any()

export type InvalidDBSubnetStateFault = v.InferOutput<typeof InvalidDBSubnetStateFaultSchema>

export const DeleteEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type DeleteEventSubscriptionResult = v.InferOutput<
  typeof DeleteEventSubscriptionResultSchema
>

export const InvalidEventSubscriptionStateFaultSchema = v.any()

export type InvalidEventSubscriptionStateFault = v.InferOutput<
  typeof InvalidEventSubscriptionStateFaultSchema
>

export const DeleteGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type DeleteGlobalClusterResult = v.InferOutput<typeof DeleteGlobalClusterResultSchema>

export const DBClusterEndpointSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterEndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterEndpointResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          ),
        ),
      ]),
      CustomEndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          ),
        ),
      ]),
      StaticMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of DB instance identifiers that are part of the custom endpoint group.',
          ),
        ),
      ]),
      ExcludedMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          ),
        ),
      ]),
      DBClusterEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  ),
)

export type DBClusterEndpoint = v.InferOutput<typeof DBClusterEndpointSchema>

export const DBClusterEndpointListSchema = v.array(v.intersect([DBClusterEndpointSchema, v.any()]))

export type DBClusterEndpointList = v.InferOutput<typeof DBClusterEndpointListSchema>

export const DBClusterEndpointMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
    DBClusterEndpoints: v.intersect([
      DBClusterEndpointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the details of the endpoints associated with the cluster and matching any filter conditions.',
        ),
      ),
    ]),
  }),
)

export type DBClusterEndpointMessage = v.InferOutput<typeof DBClusterEndpointMessageSchema>

export const FilterValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    Values: v.intersect([
      FilterValueListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  }),
  v.description('This type is not currently supported.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const DBClusterParameterGroupListSchema = v.array(
  v.intersect([DBClusterParameterGroupSchema, v.any()]),
)

export type DBClusterParameterGroupList = v.InferOutput<typeof DBClusterParameterGroupListSchema>

export const DBClusterParameterGroupsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBClusterParameterGroups: v.intersect([
      DBClusterParameterGroupListSchema,
      v.pipe(v.any(), v.description('A list of DB cluster parameter groups.')),
    ]),
  }),
)

export type DBClusterParameterGroupsMessage = v.InferOutput<
  typeof DBClusterParameterGroupsMessageSchema
>

export const ApplyMethodSchema = v.picklist(['immediate', 'pending-reboot'])

export type ApplyMethod = v.InferOutput<typeof ApplyMethodSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
      ]),
      ParameterValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides a description of the parameter.')),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
      ]),
      ApplyType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the engine specific parameters type.')),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid data type for the parameter.')),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid range of values for the parameter.')),
      ]),
      IsModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
          ),
        ),
      ]),
      MinimumEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The earliest engine version to which the parameter can apply.'),
        ),
      ]),
      ApplyMethod: v.intersect([
        ApplyMethodSchema,
        v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
      ]),
    }),
  ),
  v.description('Specifies a parameter.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ParametersListSchema = v.array(v.intersect([ParameterSchema, v.any()]))

export type ParametersList = v.InferOutput<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description('Provides a list of parameters for the DB cluster parameter group.'),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeDBClusterParameters request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
  }),
)

export type DBClusterParameterGroupDetails = v.InferOutput<
  typeof DBClusterParameterGroupDetailsSchema
>

export const AttributeValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AttributeValueList = v.InferOutput<typeof AttributeValueListSchema>

export const DBClusterSnapshotAttributeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
          ),
        ),
      ]),
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon account to copy or restore.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
  ),
)

export type DBClusterSnapshotAttribute = v.InferOutput<typeof DBClusterSnapshotAttributeSchema>

export const DBClusterSnapshotAttributeListSchema = v.array(
  v.intersect([DBClusterSnapshotAttributeSchema, v.any()]),
)

export type DBClusterSnapshotAttributeList = v.InferOutput<
  typeof DBClusterSnapshotAttributeListSchema
>

export const DBClusterSnapshotAttributesResultSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the manual DB cluster snapshot that the attributes apply to.',
          ),
        ),
      ]),
      DBClusterSnapshotAttributes: v.intersect([
        DBClusterSnapshotAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of attributes and values for the manual DB cluster snapshot.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the results of a successful call to the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to copy or restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
  ),
)

export type DBClusterSnapshotAttributesResult = v.InferOutput<
  typeof DBClusterSnapshotAttributesResultSchema
>

export const DescribeDBClusterSnapshotAttributesResultSchema = v.partial(
  v.object({ DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema }),
)

export type DescribeDBClusterSnapshotAttributesResult = v.InferOutput<
  typeof DescribeDBClusterSnapshotAttributesResultSchema
>

export const DBClusterSnapshotListSchema = v.array(v.intersect([DBClusterSnapshotSchema, v.any()]))

export type DBClusterSnapshotList = v.InferOutput<typeof DBClusterSnapshotListSchema>

export const DBClusterSnapshotMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <a>DescribeDBClusterSnapshots</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
    DBClusterSnapshots: v.intersect([
      DBClusterSnapshotListSchema,
      v.pipe(v.any(), v.description('Provides a list of DB cluster snapshots for the user.')),
    ]),
  }),
)

export type DBClusterSnapshotMessage = v.InferOutput<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = v.array(v.intersect([DBClusterSchema, v.any()]))

export type DBClusterList = v.InferOutput<typeof DBClusterListSchema>

export const DBClusterMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that can be used in a subsequent DescribeDBClusters request.',
        ),
      ),
    ]),
    DBClusters: v.intersect([
      DBClusterListSchema,
      v.pipe(v.any(), v.description('Contains a list of DB clusters for the user.')),
    ]),
  }),
)

export type DBClusterMessage = v.InferOutput<typeof DBClusterMessageSchema>

export const CharacterSetSchema = v.pipe(
  v.partial(
    v.object({
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the character set.')),
      ]),
      CharacterSetDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the character set.')),
      ]),
    }),
  ),
  v.description('Specifies a character set.'),
)

export type CharacterSet = v.InferOutput<typeof CharacterSetSchema>

export const SupportedCharacterSetsListSchema = v.array(v.intersect([CharacterSetSchema, v.any()]))

export type SupportedCharacterSetsList = v.InferOutput<typeof SupportedCharacterSetsListSchema>

export const UpgradeTargetSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the upgrade target database engine.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number of the upgrade target database engine.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the database engine that a DB instance can be upgraded to.',
          ),
        ),
      ]),
      AutoUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the target version is applied to any source DB instances that have AutoMinorVersionUpgrade set to true.',
          ),
        ),
      ]),
      IsMajorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether a database engine is upgraded to a major version.',
          ),
        ),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Neptune global databases with the target engine version.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The version of the database engine that a DB instance can be upgraded to.'),
)

export type UpgradeTarget = v.InferOutput<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = v.array(v.intersect([UpgradeTargetSchema, v.any()]))

export type ValidUpgradeTargetList = v.InferOutput<typeof ValidUpgradeTargetListSchema>

export const TimezoneSchema = v.pipe(
  v.partial(
    v.object({
      TimezoneName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the time zone.')),
      ]),
    }),
  ),
  v.description('A time zone associated with a <a>DBInstance</a>.'),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const SupportedTimezonesListSchema = v.array(v.intersect([TimezoneSchema, v.any()]))

export type SupportedTimezonesList = v.InferOutput<typeof SupportedTimezonesListSchema>

export const DBEngineVersionSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the database engine.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number of the database engine.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the DB parameter group family for the database engine.'),
        ),
      ]),
      DBEngineDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the database engine.')),
      ]),
      DBEngineVersionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the database engine version.')),
      ]),
      DefaultCharacterSet: v.intersect([
        CharacterSetSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      SupportedCharacterSets: v.intersect([
        SupportedCharacterSetsListSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      ValidUpgradeTarget: v.intersect([
        ValidUpgradeTargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of engine versions that this database engine version can be upgraded to.',
          ),
        ),
      ]),
      SupportedTimezones: v.intersect([
        SupportedTimezonesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the time zones supported by this engine for the <code>Timezone</code> parameter of the <code>CreateDBInstance</code> action.',
          ),
        ),
      ]),
      ExportableLogTypes: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of logs that the database engine has available for export to CloudWatch Logs.',
          ),
        ),
      ]),
      SupportsLogExportsToCloudwatchLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the engine version supports exporting the log types specified by ExportableLogTypes to CloudWatch Logs.',
          ),
        ),
      ]),
      SupportsReadReplica: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the database engine version supports read replicas.'),
        ),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora global databases with a specific DB engine version.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' This data type is used as a response element in the action <a>DescribeDBEngineVersions</a>.',
  ),
)

export type DBEngineVersion = v.InferOutput<typeof DBEngineVersionSchema>

export const DBEngineVersionListSchema = v.array(v.intersect([DBEngineVersionSchema, v.any()]))

export type DBEngineVersionList = v.InferOutput<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBEngineVersions: v.intersect([
      DBEngineVersionListSchema,
      v.pipe(v.any(), v.description(' A list of <code>DBEngineVersion</code> elements.')),
    ]),
  }),
)

export type DBEngineVersionMessage = v.InferOutput<typeof DBEngineVersionMessageSchema>

export const DBInstanceListSchema = v.array(v.intersect([DBInstanceSchema, v.any()]))

export type DBInstanceList = v.InferOutput<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
    DBInstances: v.intersect([
      DBInstanceListSchema,
      v.pipe(v.any(), v.description(' A list of <a>DBInstance</a> instances.')),
    ]),
  }),
)

export type DBInstanceMessage = v.InferOutput<typeof DBInstanceMessageSchema>

export const DBParameterGroupListSchema = v.array(v.intersect([DBParameterGroupSchema, v.any()]))

export type DBParameterGroupList = v.InferOutput<typeof DBParameterGroupListSchema>

export const DBParameterGroupsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBParameterGroups: v.intersect([
      DBParameterGroupListSchema,
      v.pipe(v.any(), v.description('A list of <a>DBParameterGroup</a> instances.')),
    ]),
  }),
)

export type DBParameterGroupsMessage = v.InferOutput<typeof DBParameterGroupsMessageSchema>

export const DBParameterGroupDetailsSchema = v.partial(
  v.object({
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(v.any(), v.description('A list of <a>Parameter</a> values.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DBParameterGroupDetails = v.InferOutput<typeof DBParameterGroupDetailsSchema>

export const DBSubnetGroupsSchema = v.array(v.intersect([DBSubnetGroupSchema, v.any()]))

export type DBSubnetGroups = v.InferOutput<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBSubnetGroups: v.intersect([
      DBSubnetGroupsSchema,
      v.pipe(v.any(), v.description(' A list of <a>DBSubnetGroup</a> instances.')),
    ]),
  }),
)

export type DBSubnetGroupMessage = v.InferOutput<typeof DBSubnetGroupMessageSchema>

export const EngineDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the DB parameter group family that the engine default parameters apply to.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(v.any(), v.description('Contains a list of engine default parameters.')),
      ]),
    }),
  ),
  v.description(
    ' Contains the result of a successful invocation of the <a>DescribeEngineDefaultParameters</a> action.',
  ),
)

export type EngineDefaults = v.InferOutput<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = v.partial(
  v.object({ EngineDefaults: EngineDefaultsSchema }),
)

export type DescribeEngineDefaultClusterParametersResult = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const DescribeEngineDefaultParametersResultSchema = v.partial(
  v.object({ EngineDefaults: EngineDefaultsSchema }),
)

export type DescribeEngineDefaultParametersResult = v.InferOutput<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const EventCategoriesMapSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source type that the returned categories belong to')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('The event categories for the specified source type')),
      ]),
    }),
  ),
  v.description(
    'Contains the results of a successful invocation of the <a>DescribeEventCategories</a> action.',
  ),
)

export type EventCategoriesMap = v.InferOutput<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = v.array(
  v.intersect([EventCategoriesMapSchema, v.any()]),
)

export type EventCategoriesMapList = v.InferOutput<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = v.partial(
  v.object({
    EventCategoriesMapList: v.intersect([
      EventCategoriesMapListSchema,
      v.pipe(v.any(), v.description('A list of EventCategoriesMap data types.')),
    ]),
  }),
)

export type EventCategoriesMessage = v.InferOutput<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = v.array(v.intersect([EventSubscriptionSchema, v.any()]))

export type EventSubscriptionsList = v.InferOutput<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    EventSubscriptionsList: v.intersect([
      EventSubscriptionsListSchema,
      v.pipe(v.any(), v.description('A list of EventSubscriptions data types.')),
    ]),
  }),
)

export type EventSubscriptionsMessage = v.InferOutput<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = v.picklist([
  'db-instance',
  'db-parameter-group',
  'db-security-group',
  'db-snapshot',
  'db-cluster',
  'db-cluster-snapshot',
])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the identifier for the source of the event.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(v.any(), v.description('Specifies the source type for this event.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the text of this event.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('Specifies the category for the event.')),
      ]),
      Date: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Specifies the date and time of the event.')),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the event.')),
      ]),
    }),
  ),
  v.description(
    ' This data type is used as a response element in the <a>DescribeEvents</a> action.',
  ),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(v.intersect([EventSchema, v.any()]))

export type EventList = v.InferOutput<typeof EventListSchema>

export const EventsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
    Events: v.intersect([
      EventListSchema,
      v.pipe(v.any(), v.description(' A list of <a>Event</a> instances.')),
    ]),
  }),
)

export type EventsMessage = v.InferOutput<typeof EventsMessageSchema>

export const GlobalClusterListSchema = v.array(v.intersect([GlobalClusterSchema, v.any()]))

export type GlobalClusterList = v.InferOutput<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token. If this parameter is returned in the response, more records are available, which can be retrieved by one or more additional calls to <code>DescribeGlobalClusters</code>.',
        ),
      ),
    ]),
    GlobalClusters: v.intersect([
      GlobalClusterListSchema,
      v.pipe(
        v.any(),
        v.description('The list of global clusters and instances returned by this request.'),
      ),
    ]),
  }),
)

export type GlobalClustersMessage = v.InferOutput<typeof GlobalClustersMessageSchema>

export const AvailabilityZoneListSchema = v.array(v.intersect([AvailabilityZoneSchema, v.any()]))

export type AvailabilityZoneList = v.InferOutput<typeof AvailabilityZoneListSchema>

export const OrderableDBInstanceOptionSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine type of a DB instance.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine version of a DB instance.')),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB instance class for a DB instance.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The license model for a DB instance.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(v.any(), v.description('A list of Availability Zones for a DB instance.')),
      ]),
      MultiAZCapable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance is Multi-AZ capable.')),
      ]),
      ReadReplicaCapable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance can have a Read Replica.')),
      ]),
      Vpc: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance is in a VPC.')),
      ]),
      SupportsStorageEncryption: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports encrypted storage.'),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the storage type for a DB instance.')),
      ]),
      SupportsIops: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports provisioned IOPS.'),
        ),
      ]),
      SupportsEnhancedMonitoring: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.',
          ),
        ),
      ]),
      SupportsIAMDatabaseAuthentication: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports IAM database authentication.'),
        ),
      ]),
      SupportsPerformanceInsights: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
      ]),
      MinStorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Minimum storage size for a DB instance.')),
      ]),
      MaxStorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Maximum storage size for a DB instance.')),
      ]),
      MinIopsPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Minimum total provisioned IOPS for a DB instance.')),
      ]),
      MaxIopsPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Maximum total provisioned IOPS for a DB instance.')),
      ]),
      MinIopsPerGib: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('Minimum provisioned IOPS per GiB for a DB instance.')),
      ]),
      MaxIopsPerGib: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('Maximum provisioned IOPS per GiB for a DB instance.')),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Neptune global databases with a specific combination of other DB engine attributes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains a list of available options for a DB instance.</p> <p> This data type is used as a response element in the <a>DescribeOrderableDBInstanceOptions</a> action.</p>',
  ),
)

export type OrderableDBInstanceOption = v.InferOutput<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = v.array(
  v.intersect([OrderableDBInstanceOptionSchema, v.any()]),
)

export type OrderableDBInstanceOptionsList = v.InferOutput<
  typeof OrderableDBInstanceOptionsListSchema
>

export const OrderableDBInstanceOptionsMessageSchema = v.partial(
  v.object({
    OrderableDBInstanceOptions: v.intersect([
      OrderableDBInstanceOptionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An <a>OrderableDBInstanceOption</a> structure containing information about orderable options for the DB instance.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
  }),
)

export type OrderableDBInstanceOptionsMessage = v.InferOutput<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = v.array(
  v.intersect([ResourcePendingMaintenanceActionsSchema, v.any()]),
)

export type PendingMaintenanceActions = v.InferOutput<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = v.partial(
  v.object({
    PendingMaintenanceActions: v.intersect([
      PendingMaintenanceActionsSchema,
      v.pipe(v.any(), v.description('A list of the pending maintenance actions for the resource.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type PendingMaintenanceActionsMessage = v.InferOutput<
  typeof PendingMaintenanceActionsMessageSchema
>

export const RangeSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The minimum value in the range.')),
      ]),
      To: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum value in the range.')),
      ]),
      Step: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000, 7,000, 8,000...",
          ),
        ),
      ]),
    }),
  ),
  v.description('A range of integer values.'),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const RangeListSchema = v.array(v.intersect([RangeSchema, v.any()]))

export type RangeList = v.InferOutput<typeof RangeListSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const DoubleRangeSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The minimum value in the range.')),
      ]),
      To: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The maximum value in the range.')),
      ]),
    }),
  ),
  v.description('A range of double values.'),
)

export type DoubleRange = v.InferOutput<typeof DoubleRangeSchema>

export const DoubleRangeListSchema = v.array(v.intersect([DoubleRangeSchema, v.any()]))

export type DoubleRangeList = v.InferOutput<typeof DoubleRangeListSchema>

export const ValidStorageOptionsSchema = v.pipe(
  v.partial(
    v.object({
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The valid storage types for your DB instance. For example, gp2, io1.'),
        ),
      ]),
      StorageSize: v.intersect([
        RangeListSchema,
        v.pipe(
          v.any(),
          v.description('The valid range of storage in gibibytes. For example, 100 to 16384.'),
        ),
      ]),
      ProvisionedIops: v.intersect([
        RangeListSchema,
        v.pipe(
          v.any(),
          v.description('The valid range of provisioned IOPS. For example, 1000-20000.'),
        ),
      ]),
      IopsToStorageRatio: v.intersect([
        DoubleRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid range of Provisioned IOPS to gibibytes of storage multiplier. For example, 3-10, which means that provisioned IOPS can be between 3 and 10 times storage.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about valid modifications that you can make to your DB instance.</p> <p>Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action.</p>',
  ),
)

export type ValidStorageOptions = v.InferOutput<typeof ValidStorageOptionsSchema>

export const ValidStorageOptionsListSchema = v.array(
  v.intersect([ValidStorageOptionsSchema, v.any()]),
)

export type ValidStorageOptionsList = v.InferOutput<typeof ValidStorageOptionsListSchema>

export const ValidDBInstanceModificationsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Storage: v.intersect([
        ValidStorageOptionsListSchema,
        v.pipe(v.any(), v.description('Valid storage options for your DB instance.')),
      ]),
    }),
  ),
  v.description(
    'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action. You can use this information when you call <a>ModifyDBInstance</a>. ',
  ),
)

export type ValidDBInstanceModificationsMessage = v.InferOutput<
  typeof ValidDBInstanceModificationsMessageSchema
>

export const DescribeValidDBInstanceModificationsResultSchema = v.partial(
  v.object({ ValidDBInstanceModificationsMessage: ValidDBInstanceModificationsMessageSchema }),
)

export type DescribeValidDBInstanceModificationsResult = v.InferOutput<
  typeof DescribeValidDBInstanceModificationsResultSchema
>

export const FailoverDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type FailoverDBClusterResult = v.InferOutput<typeof FailoverDBClusterResultSchema>

export const FailoverGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type FailoverGlobalClusterResult = v.InferOutput<typeof FailoverGlobalClusterResultSchema>

export const TagListSchema = v.array(v.intersect([TagSchema, v.any()]))

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagListMessageSchema = v.partial(
  v.object({
    TagList: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('List of tags returned by the ListTagsForResource operation.')),
    ]),
  }),
)

export type TagListMessage = v.InferOutput<typeof TagListMessageSchema>

export const ModifyDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type ModifyDBClusterResult = v.InferOutput<typeof ModifyDBClusterResultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = v.any()

export type InvalidDBSecurityGroupStateFault = v.InferOutput<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const ModifyDBClusterEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterEndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterEndpointResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          ),
        ),
      ]),
      CustomEndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          ),
        ),
      ]),
      StaticMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of DB instance identifiers that are part of the custom endpoint group.',
          ),
        ),
      ]),
      ExcludedMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          ),
        ),
      ]),
      DBClusterEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  ),
)

export type ModifyDBClusterEndpointOutput = v.InferOutput<
  typeof ModifyDBClusterEndpointOutputSchema
>

export const DBClusterParameterGroupNameMessageSchema = v.partial(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type DBClusterParameterGroupNameMessage = v.InferOutput<
  typeof DBClusterParameterGroupNameMessageSchema
>

export const ModifyDBClusterSnapshotAttributeResultSchema = v.partial(
  v.object({ DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema }),
)

export type ModifyDBClusterSnapshotAttributeResult = v.InferOutput<
  typeof ModifyDBClusterSnapshotAttributeResultSchema
>

export const SharedSnapshotQuotaExceededFaultSchema = v.any()

export type SharedSnapshotQuotaExceededFault = v.InferOutput<
  typeof SharedSnapshotQuotaExceededFaultSchema
>

export const ModifyDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type ModifyDBInstanceResult = v.InferOutput<typeof ModifyDBInstanceResultSchema>

export const DBUpgradeDependencyFailureFaultSchema = v.any()

export type DBUpgradeDependencyFailureFault = v.InferOutput<
  typeof DBUpgradeDependencyFailureFaultSchema
>

export const CertificateNotFoundFaultSchema = v.any()

export type CertificateNotFoundFault = v.InferOutput<typeof CertificateNotFoundFaultSchema>

export const DBParameterGroupNameMessageSchema = v.partial(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Provides the name of the DB parameter group.')),
    ]),
  }),
)

export type DBParameterGroupNameMessage = v.InferOutput<typeof DBParameterGroupNameMessageSchema>

export const ModifyDBSubnetGroupResultSchema = v.partial(
  v.object({ DBSubnetGroup: DBSubnetGroupSchema }),
)

export type ModifyDBSubnetGroupResult = v.InferOutput<typeof ModifyDBSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = v.any()

export type SubnetAlreadyInUse = v.InferOutput<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type ModifyEventSubscriptionResult = v.InferOutput<
  typeof ModifyEventSubscriptionResultSchema
>

export const ModifyGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type ModifyGlobalClusterResult = v.InferOutput<typeof ModifyGlobalClusterResultSchema>

export const PromoteReadReplicaDBClusterResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type PromoteReadReplicaDBClusterResult = v.InferOutput<
  typeof PromoteReadReplicaDBClusterResultSchema
>

export const RebootDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type RebootDBInstanceResult = v.InferOutput<typeof RebootDBInstanceResultSchema>

export const RemoveFromGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type RemoveFromGlobalClusterResult = v.InferOutput<
  typeof RemoveFromGlobalClusterResultSchema
>

export const DBClusterRoleNotFoundFaultSchema = v.any()

export type DBClusterRoleNotFoundFault = v.InferOutput<typeof DBClusterRoleNotFoundFaultSchema>

export const RemoveSourceIdentifierFromSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type RemoveSourceIdentifierFromSubscriptionResult = v.InferOutput<
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema
>

export const RestoreDBClusterFromSnapshotResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type RestoreDBClusterFromSnapshotResult = v.InferOutput<
  typeof RestoreDBClusterFromSnapshotResultSchema
>

export const InsufficientDBClusterCapacityFaultSchema = v.any()

export type InsufficientDBClusterCapacityFault = v.InferOutput<
  typeof InsufficientDBClusterCapacityFaultSchema
>

export const InvalidDBSnapshotStateFaultSchema = v.any()

export type InvalidDBSnapshotStateFault = v.InferOutput<typeof InvalidDBSnapshotStateFaultSchema>

export const InvalidRestoreFaultSchema = v.any()

export type InvalidRestoreFault = v.InferOutput<typeof InvalidRestoreFaultSchema>

export const RestoreDBClusterToPointInTimeResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type RestoreDBClusterToPointInTimeResult = v.InferOutput<
  typeof RestoreDBClusterToPointInTimeResultSchema
>

export const StartDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type StartDBClusterResult = v.InferOutput<typeof StartDBClusterResultSchema>

export const StopDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type StopDBClusterResult = v.InferOutput<typeof StopDBClusterResultSchema>

export const AddRoleToDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster to associate the IAM role with.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to associate with the Neptune DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the feature for the Neptune DB cluster that the IAM role is to be associated with. For the list of supported feature names, see <a href="neptune/latest/userguide/api-other-apis.html#DBEngineVersion">DBEngineVersion</a>.',
        ),
      ),
    ]),
  ),
})

export type AddRoleToDBClusterMessage = v.InferOutput<typeof AddRoleToDBClusterMessageSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = v.object({
  SubscriptionName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the event notification subscription you want to add a source identifier to.',
      ),
    ),
  ]),
  SourceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type AddSourceIdentifierToSubscriptionMessage = v.InferOutput<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Neptune resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags to be assigned to the Amazon Neptune resource.')),
  ]),
})

export type AddTagsToResourceMessage = v.InferOutput<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = v.object({
  ResourceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      ),
    ),
  ]),
  ApplyAction: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>',
      ),
    ),
  ]),
  OptInType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
      ),
    ),
  ]),
})

export type ApplyPendingMaintenanceActionMessage = v.InferOutput<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const CloudwatchLogsExportConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EnableLogTypes: v.intersect([
        LogTypeListSchema,
        v.pipe(v.any(), v.description('The list of log types to enable.')),
      ]),
      DisableLogTypes: v.intersect([
        LogTypeListSchema,
        v.pipe(v.any(), v.description('The list of log types to disable.')),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
  ),
)

export type CloudwatchLogsExportConfiguration = v.InferOutput<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = v.object({
  SourceDBClusterParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> <li> <p>If the source DB cluster parameter group is in the same Amazon Region as the copy, specify a valid DB parameter group identifier, for example <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source DB parameter group is in a different Amazon Region than the copy, specify a valid DB cluster parameter group ARN, for example <code>arn:aws:rds:us-east-1:123456789012:cluster-pg:custom-cluster-group1</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  TargetDBClusterParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
      ),
    ),
  ]),
  TargetDBClusterParameterGroupDescription: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A description for the copied DB cluster parameter group.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The tags to be assigned to the copied DB cluster parameter group.'),
      ),
    ]),
  ),
})

export type CopyDBClusterParameterGroupMessage = v.InferOutput<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = v.object({
  SourceDBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the DB cluster snapshot to copy. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>Specify a valid DB snapshot identifier.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
      ),
    ),
  ]),
  TargetDBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
      ),
    ),
  ]),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Amazon KMS key ID for an encrypted DB cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon account, then you must specify a value for <code>KmsKeyId</code>.</p> <p> KMS encryption keys are specific to the Amazon Region that they are created in, and you can't use encryption keys from one Amazon Region in another Amazon Region.</p> <p>You cannot encrypt an unencrypted DB cluster snapshot when you copy it. If you try to copy an unencrypted DB cluster snapshot and specify a value for the KmsKeyId parameter, an error is returned.</p>",
        ),
      ),
    ]),
  ),
  PreSignedUrl: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not currently supported.'))]),
  ),
  CopyTags: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'True to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot, and otherwise false. The default is false.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the new DB cluster snapshot copy.')),
    ]),
  ),
})

export type CopyDBClusterSnapshotMessage = v.InferOutput<typeof CopyDBClusterSnapshotMessageSchema>

export const CopyDBParameterGroupMessageSchema = v.object({
  SourceDBParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> <li> <p>Must specify a valid DB parameter group identifier, for example <code>my-db-param-group</code>, or a valid ARN.</p> </li> </ul>',
      ),
    ),
  ]),
  TargetDBParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>',
      ),
    ),
  ]),
  TargetDBParameterGroupDescription: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A description for the copied DB parameter group.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the copied DB parameter group.')),
    ]),
  ),
})

export type CopyDBParameterGroupMessage = v.InferOutput<typeof CopyDBParameterGroupMessageSchema>

export const CreateDBClusterEndpointMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier to use for the new endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  EndpointType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
      ),
    ),
  ]),
  StaticMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of DB instance identifiers that are part of the custom endpoint group.',
        ),
      ),
    ]),
  ),
  ExcludedMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Amazon Neptune resource.')),
    ]),
  ),
})

export type CreateDBClusterEndpointMessage = v.InferOutput<
  typeof CreateDBClusterEndpointMessageSchema
>

export const VpcSecurityGroupIdListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type VpcSecurityGroupIdList = v.InferOutput<typeof VpcSecurityGroupIdListSchema>

export const ServerlessV2ScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  ),
)

export type ServerlessV2ScalingConfiguration = v.InferOutput<
  typeof ServerlessV2ScalingConfigurationSchema
>

export const CreateDBClusterMessageSchema = v.object({
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZonesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of EC2 Availability Zones that instances in the DB cluster can be created in.',
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  CharacterSetName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        ),
      ),
    ]),
  ),
  DatabaseName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon Neptune will not create a database in the DB cluster you are creating.',
        ),
      ),
    ]),
  ),
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      ),
    ),
  ]),
  DBClusterParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('A list of EC2 VPC security groups to associate with this DB cluster.'),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A DB subnet group to associate with this DB cluster.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        ),
      ),
    ]),
  ),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>neptune</code> </p>',
      ),
    ),
  ]),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of the database engine to use for the new DB cluster.</p> <p>Example: <code>1.0.2.1</code> </p>',
        ),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the instances in the DB cluster accept connections.</p> <p> Default: <code>8182</code> </p>',
        ),
      ),
    ]),
  ),
  MasterUsername: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  MasterUserPassword: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        ),
      ),
    ]),
  ),
  ReplicationSourceIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the new DB cluster.')),
    ]),
  ),
  StorageEncrypted: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(v.any(), v.description('Specifies whether the DB cluster is encrypted.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon KMS key identifier for an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon Neptune will use the encryption key used to encrypt the source. Otherwise, Amazon Neptune will use your default encryption key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is true and <code>ReplicationSourceIdentifier</code> is not specified, then Amazon Neptune will use your default encryption key.</p> </li> </ul> <p>Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p> <p>If you create a Read Replica of an encrypted DB cluster in another Amazon Region, you must set <code>KmsKeyId</code> to a KMS key ID that is valid in the destination Amazon Region. This key is used to encrypt the Read Replica in that Amazon Region.</p>',
        ),
      ),
    ]),
  ),
  PreSignedUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If set to <code>true</code>, enables Amazon Identity and Access Management (IAM) authentication for the entire DB cluster (this cannot be set at an instance level).</p> <p>Default: <code>false</code>.</p>',
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is enabled.",
        ),
      ),
    ]),
  ),
  ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
  GlobalClusterIdentifier: v.optional(
    v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Neptune global database to which this new DB cluster should be added.',
        ),
      ),
    ]),
  ),
})

export type CreateDBClusterMessage = v.InferOutput<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = v.object({
  DBClusterParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBClusterParameterGroup.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      ),
    ),
  ]),
  DBParameterGroupFamily: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.',
      ),
    ),
  ]),
  Description: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The description for the DB cluster parameter group.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The tags to be assigned to the new DB cluster parameter group.'),
      ),
    ]),
  ),
})

export type CreateDBClusterParameterGroupMessage = v.InferOutput<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = v.object({
  DBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>',
      ),
    ),
  ]),
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the DB cluster to create a snapshot for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the DB cluster snapshot.')),
    ]),
  ),
})

export type CreateDBClusterSnapshotMessage = v.InferOutput<
  typeof CreateDBClusterSnapshotMessageSchema
>

export const DBSecurityGroupNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type DBSecurityGroupNameList = v.InferOutput<typeof DBSecurityGroupNameListSchema>

export const CreateDBInstanceMessageSchema = v.object({
  DBName: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported.'))])),
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
      ),
    ),
  ]),
  AllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(v.any(), v.description('Not supported by Neptune.')),
    ]),
  ),
  DBInstanceClass: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.',
      ),
    ),
  ]),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>neptune</code> </p>',
      ),
    ),
  ]),
  MasterUsername: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  MasterUserPassword: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  DBSecurityGroups: v.optional(
    v.intersect([
      DBSecurityGroupNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of DB security groups to associate with this DB instance.</p> <p>Default: The default DB security group for the database engine.</p>',
        ),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
        ),
      ),
    ]),
  ),
  AvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> The EC2 Availability Zone that the DB instance is created in</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Region.</p> <p> Example: <code>us-east-1d</code> </p> <p> Constraint: The AvailabilityZone parameter can't be specified if the MultiAZ parameter is set to <code>true</code>. The specified Availability Zone must be in the same Amazon Region as the current endpoint.</p>",
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A DB subnet group to associate with this DB instance.</p> <p>If there is no DB subnet group, then it is a non-VPC DB instance.</p>',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        ),
      ),
    ]),
  ),
  DBParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB parameter group to associate with this DB instance. If this argument is omitted, the default DBParameterGroup for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days for which automated backups are retained.</p> <p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35</p> </li> <li> <p>Cannot be set to 0 if the DB instance is a source to Read Replicas</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The daily time range during which automated backups are created.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p>',
        ),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the database accepts connections.</p> <p>Not applicable. The port is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p> Default: <code>8182</code> </p> <p>Type: Integer</p>',
        ),
      ),
    ]),
  ),
  MultiAZ: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies if the DB instance is a Multi-AZ deployment. You can't set the AvailabilityZone parameter if the MultiAZ parameter is set to true.",
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the database engine to use. Currently, setting this parameter has no effect.',
        ),
      ),
    ]),
  ),
  AutoMinorVersionUpgrade: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates that minor engine upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    ]),
  ),
  LicenseModel: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>License model information for this DB instance.</p> <p> Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
        ),
      ),
    ]),
  ),
  Iops: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  CharacterSetName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  PubliclyAccessible: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('This flag should no longer be used.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the new instance.')),
    ]),
  ),
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the DB cluster that the instance will belong to.</p> <p>For information on creating a DB cluster, see <a>CreateDBCluster</a>.</p> <p>Type: String</p>',
      ),
    ),
  ]),
  StorageType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Not applicable. Storage is managed by the DB Cluster.</p>',
        ),
      ),
    ]),
  ),
  TdeCredentialArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN from the key store with which to associate the instance for TDE encryption.',
        ),
      ),
    ]),
  ),
  TdeCredentialPassword: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The password for the given ARN from the key store in order to access the device.',
        ),
      ),
    ]),
  ),
  StorageEncrypted: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the DB instance is encrypted.</p> <p>Not applicable. The encryption for DB instances is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: false</p>',
        ),
      ),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon KMS key identifier for an encrypted DB instance.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB instance with the same Amazon account that owns the KMS encryption key used to encrypt the new DB instance, then you can use the KMS key alias instead of the ARN for the KM encryption key.</p> <p>Not applicable. The KMS key identifier is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>If the <code>StorageEncrypted</code> parameter is true, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon Neptune will use your default encryption key. Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p>',
        ),
      ),
    ]),
  ),
  Domain: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Specify the Active Directory Domain to create the instance in.'),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        ),
      ),
    ]),
  ),
  MonitoringInterval: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        ),
      ),
    ]),
  ),
  MonitoringRoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        ),
      ),
    ]),
  ),
  DomainIAMRoleName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the name of the IAM role to be used when making API calls to the Directory Service.',
        ),
      ),
    ]),
  ),
  PromotionTier: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that specifies the order in which an Read Replica is promoted to the primary instance after a failure of the existing primary instance. </p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        ),
      ),
    ]),
  ),
  Timezone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time zone of the DB instance.')),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(v.any(), v.description('Not supported by Neptune (ignored).')),
    ]),
  ),
  EnablePerformanceInsights: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  PerformanceInsightsKMSKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.</p> <p>DB instances in a DB cluster can be deleted even when deletion protection is enabled in their parent DB cluster.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateDBInstanceMessage = v.InferOutput<typeof CreateDBInstanceMessageSchema>

export const CreateDBParameterGroupMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      ),
    ),
  ]),
  DBParameterGroupFamily: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.',
      ),
    ),
  ]),
  Description: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The description for the DB parameter group.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the new DB parameter group.')),
    ]),
  ),
})

export type CreateDBParameterGroupMessage = v.InferOutput<
  typeof CreateDBParameterGroupMessageSchema
>

export const SubnetIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SubnetIdentifierList = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = v.object({
  DBSubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
      ),
    ),
  ]),
  DBSubnetGroupDescription: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The description for the DB subnet group.')),
  ]),
  SubnetIds: v.intersect([
    SubnetIdentifierListSchema,
    v.pipe(v.any(), v.description('The EC2 Subnet IDs for the DB subnet group.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the new DB subnet group.')),
    ]),
  ),
})

export type CreateDBSubnetGroupMessage = v.InferOutput<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = v.object({
  SubscriptionName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the subscription.</p> <p>Constraints: The name must be less than 255 characters.</p>',
      ),
    ),
  ]),
  SnsTopicArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
      ),
    ),
  ]),
  SourceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> </p>',
        ),
      ),
    ]),
  ),
  EventCategories: v.optional(
    v.intersect([
      EventCategoriesListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
        ),
      ),
    ]),
  ),
  SourceIds: v.optional(
    v.intersect([
      SourceIdsListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIds are supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  Enabled: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A Boolean value; set to <b>true</b> to activate the subscription, set to <b>false</b> to create the subscription but not active it.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be applied to the new event subscription.')),
    ]),
  ),
})

export type CreateEventSubscriptionMessage = v.InferOutput<
  typeof CreateEventSubscriptionMessageSchema
>

export const CreateGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(v.any(), v.description('The cluster identifier of the new global database cluster.')),
  ]),
  SourceDBClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(<i>Optional</i>) The Amazon Resource Name (ARN) of an existing Neptune DB cluster to use as the primary cluster of the new global database.',
        ),
      ),
    ]),
  ),
  Engine: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the database engine to be used in the global database.</p> <p>Valid values: <code>neptune</code> </p>',
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Neptune engine version to be used by the global database.</p> <p>Valid values: <code>1.2.0.0</code> or above.</p>',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
        ),
      ),
    ]),
  ),
  StorageEncrypted: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('The storage encryption setting for the new global database cluster.'),
      ),
    ]),
  ),
})

export type CreateGlobalClusterMessage = v.InferOutput<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterEndpointMessageSchema = v.object({
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the custom endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type DeleteDBClusterEndpointMessage = v.InferOutput<
  typeof DeleteDBClusterEndpointMessageSchema
>

export const DeleteDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The DB cluster identifier for the DB cluster to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing DBClusterIdentifier.</p> </li> </ul>",
      ),
    ),
  ]),
  SkipFinalSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Determines whether a final DB cluster snapshot is created before the DB cluster is deleted. If <code>true</code> is specified, no DB cluster snapshot is created. If <code>false</code> is specified, a DB cluster snapshot is created before the DB cluster is deleted.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  FinalDBSnapshotIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>.</p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteDBClusterMessage = v.InferOutput<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = v.object({
  DBClusterParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Cannot be associated with any DB clusters.</p> </li> </ul>",
      ),
    ),
  ]),
})

export type DeleteDBClusterParameterGroupMessage = v.InferOutput<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = v.object({
  DBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
      ),
    ),
  ]),
})

export type DeleteDBClusterSnapshotMessage = v.InferOutput<
  typeof DeleteDBClusterSnapshotMessageSchema
>

export const DeleteDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The DB instance identifier for the DB instance to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB instance.</p> </li> </ul>",
      ),
    ),
  ]),
  SkipFinalSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> Determines whether a final DB snapshot is created before the DB instance is deleted. If <code>true</code> is specified, no DBSnapshot is created. If <code>false</code> is specified, a DB snapshot is created before the DB instance is deleted.</p> <p>Note that when a DB instance is in a failure state and has a status of 'failed', 'incompatible-restore', or 'incompatible-network', it can only be deleted when the SkipFinalSnapshot parameter is set to \"true\".</p> <p>Specify <code>true</code> when deleting a Read Replica.</p> <note> <p>The FinalDBSnapshotIdentifier parameter must be specified if SkipFinalSnapshot is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>",
        ),
      ),
    ]),
  ),
  FinalDBSnapshotIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The DBSnapshotIdentifier of the new DBSnapshot created when SkipFinalSnapshot is set to <code>false</code>.</p> <note> <p>Specifying this parameter and also setting the SkipFinalShapshot parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Cannot be specified when deleting a Read Replica.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteDBInstanceMessage = v.InferOutput<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBParameterGroupMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Cannot be associated with any DB instances</p> </li> </ul>",
      ),
    ),
  ]),
})

export type DeleteDBParameterGroupMessage = v.InferOutput<
  typeof DeleteDBParameterGroupMessageSchema
>

export const DeleteDBSubnetGroupMessageSchema = v.object({
  DBSubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      ),
    ),
  ]),
})

export type DeleteDBSubnetGroupMessage = v.InferOutput<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = v.object({
  SubscriptionName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the event notification subscription you want to delete.'),
    ),
  ]),
})

export type DeleteEventSubscriptionMessage = v.InferOutput<
  typeof DeleteEventSubscriptionMessageSchema
>

export const DeleteGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The cluster identifier of the global database cluster being deleted.'),
    ),
  ]),
})

export type DeleteGlobalClusterMessage = v.InferOutput<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = v.array(v.intersect([FilterSchema, v.any()]))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeDBClusterEndpointsMessageSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        ),
      ),
    ]),
    DBClusterEndpointIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the endpoint to describe. This parameter is stored as a lowercase string.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. ',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClusterEndpointsMessage = v.InferOutput<
  typeof DescribeDBClusterEndpointsMessageSchema
>

export const DescribeDBClusterParameterGroupsMessageSchema = v.partial(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific DB cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClusterParameterGroupsMessage = v.InferOutput<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = v.object({
  DBClusterParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of a specific DB cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
      ),
    ),
  ]),
  Source: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
  ),
})

export type DescribeDBClusterParametersMessage = v.InferOutput<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = v.object({
  DBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the DB cluster snapshot to describe the attributes for.'),
    ),
  ]),
})

export type DescribeDBClusterSnapshotAttributesMessage = v.InferOutput<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
        ),
      ),
    ]),
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A specific DB cluster snapshot identifier to describe. This parameter can't be used in conjunction with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBClusterSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
        ),
      ),
    ]),
    SnapshotType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon Neptune for my Amazon account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public DB cluster snapshots with these results by setting the <code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
    IncludeShared: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to include shared manual DB cluster snapshots from other Amazon accounts that this Amazon account has been given permission to copy or restore, and otherwise false. The default is <code>false</code>.</p> <p>You can give an Amazon account permission to restore a manual DB cluster snapshot from another Amazon account by the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        ),
      ),
    ]),
    IncludePublic: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon account, and otherwise false. The default is <code>false</code>. The default is false.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClusterSnapshotsMessage = v.InferOutput<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The user-supplied DB cluster identifier. If this parameter is specified, information from only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBClusterIdentifier.</p> </li> </ul>",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB clusters created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB clusters are returned, you could use the following command:</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <a>DescribeDBClusters</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClustersMessage = v.InferOutput<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = v.partial(
  v.object({
    Engine: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The database engine to return.')),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine version to return.</p> <p>Example: <code>5.1.49</code> </p>',
        ),
      ),
    ]),
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific DB parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBParameterGroupFamily.</p> </li> </ul>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('Not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so that the following results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DefaultOnly: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates that only the default version of the specified engine or engine and major version combination is returned.',
        ),
      ),
    ]),
    ListSupportedCharacterSets: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.',
        ),
      ),
    ]),
    ListSupportedTimezones: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBEngineVersionsMessage = v.InferOutput<
  typeof DescribeDBEngineVersionsMessageSchema
>

export const DescribeDBInstancesMessageSchema = v.partial(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The user-supplied instance identifier. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB instances created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB instances are returned, you could use the following command:</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBInstancesMessage = v.InferOutput<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBParameterGroupsMessageSchema = v.partial(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeDBParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBParameterGroupsMessage = v.InferOutput<
  typeof DescribeDBParameterGroupsMessageSchema
>

export const DescribeDBParametersMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      ),
    ),
  ]),
  Source: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameter types to return.</p> <p>Default: All parameter types returned</p> <p>Valid Values: <code>user | system | engine-default</code> </p>',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeDBParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeDBParametersMessage = v.InferOutput<typeof DescribeDBParametersMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = v.partial(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DB subnet group to return details for.')),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBSubnetGroupsMessage = v.InferOutput<
  typeof DescribeDBSubnetGroupsMessageSchema
>

export const DescribeEngineDefaultClusterParametersMessageSchema = v.object({
  DBParameterGroupFamily: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the DB cluster parameter group family to return engine parameter information for.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeEngineDefaultClusterParametersMessage = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = v.object({
  DBParameterGroupFamily: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB parameter group family.')),
  ]),
  Filters: v.optional(
    v.intersect([FilterListSchema, v.pipe(v.any(), v.description('Not currently supported.'))]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeEngineDefaultParametersMessage = v.InferOutput<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = v.partial(
  v.object({
    SourceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of source that is generating the events.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  }),
)

export type DescribeEventCategoriesMessage = v.InferOutput<
  typeof DescribeEventCategoriesMessageSchema
>

export const DescribeEventSubscriptionsMessageSchema = v.partial(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the event notification subscription you want to describe.'),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
  }),
)

export type DescribeEventSubscriptionsMessage = v.InferOutput<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = v.partial(
  v.object({
    SourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIdentifier is supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        ),
      ),
    ]),
    SourceType: v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event source to retrieve events for. If no value is specified, all events are returned.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
        ),
      ),
    ]),
    Duration: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>'),
      ),
    ]),
    EventCategories: v.intersect([
      EventCategoriesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of event categories that trigger notifications for a event notification subscription.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsMessage = v.InferOutput<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user-supplied DB cluster identifier. If this parameter is specified, only information about the specified DB cluster is returned. This parameter is not case-sensitive.</p> <p>Constraints: If supplied, must match an existing DB cluster identifier.</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination marker token is included in the response that you can use to retrieve the remaining results.</p> <p>Default: <code>100</code> </p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(<i>Optional</i>) A pagination token returned by a previous call to <code>DescribeGlobalClusters</code>. If this parameter is specified, the response will only include records beyond the marker, up to the number specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeGlobalClustersMessage = v.InferOutput<
  typeof DescribeGlobalClustersMessageSchema
>

export const DescribeOrderableDBInstanceOptionsMessageSchema = v.object({
  Engine: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the engine to retrieve DB instance options for.')),
  ]),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The engine version filter value. Specify this parameter to show only the available offerings matching the specified engine version.',
        ),
      ),
    ]),
  ),
  DBInstanceClass: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
        ),
      ),
    ]),
  ),
  LicenseModel: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.',
        ),
      ),
    ]),
  ),
  Vpc: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        ),
      ),
    ]),
  ),
})

export type DescribeOrderableDBInstanceOptionsMessage = v.InferOutput<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = v.partial(
  v.object({
    ResourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of a resource to return pending maintenance actions for.'),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list will only include pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribePendingMaintenanceActionsMessage = v.InferOutput<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const DescribeValidDBInstanceModificationsMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The customer identifier or the ARN of your DB instance.')),
  ]),
})

export type DescribeValidDBInstanceModificationsMessage = v.InferOutput<
  typeof DescribeValidDBInstanceModificationsMessageSchema
>

export const FailoverDBClusterMessageSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A DB cluster identifier to force a failover for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
        ),
      ),
    ]),
    TargetDBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Read Replica in the DB cluster. For example, <code>mydbcluster-replica1</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type FailoverDBClusterMessage = v.InferOutput<typeof FailoverDBClusterMessageSchema>

export const FailoverGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Identifier of the Neptune global database that should be failed over. The identifier is the unique key assigned by the user when the Neptune global database was created. In other words, it's the name of the global database that you want to fail over.</p> <p>Constraints: Must match the identifier of an existing Neptune global database.</p>",
      ),
    ),
  ]),
  TargetDbClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to primary for the global database.',
      ),
    ),
  ]),
})

export type FailoverGlobalClusterMessage = v.InferOutput<typeof FailoverGlobalClusterMessageSchema>

export const KeyListSchema = v.array(StringSchema)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Neptune resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      ),
    ),
  ]),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
})

export type ListTagsForResourceMessage = v.InferOutput<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterEndpointMessageSchema = v.object({
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the endpoint to modify. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  EndpointType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        ),
      ),
    ]),
  ),
  StaticMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of DB instance identifiers that are part of the custom endpoint group.',
        ),
      ),
    ]),
  ),
  ExcludedMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        ),
      ),
    ]),
  ),
})

export type ModifyDBClusterEndpointMessage = v.InferOutput<
  typeof ModifyDBClusterEndpointMessageSchema
>

export const ModifyDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB cluster identifier for the cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      ),
    ),
  ]),
  NewDBClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>The first character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
        ),
      ),
    ]),
  ),
  ApplyImmediately: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is set to <code>false</code>, changes to the DB cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter only affects <code>NewDBClusterIdentifier</code> values. If you set the <code>ApplyImmediately</code> parameter value to false, then changes to <code>NewDBClusterIdentifier</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DBClusterParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the DB cluster parameter group to use for the DB cluster.'),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('A list of VPC security groups that the DB cluster will belong to.'),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        ),
      ),
    ]),
  ),
  MasterUserPassword: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>Not supported by Neptune.</i> ')),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  CloudwatchLogsExportConfiguration: v.optional(
    v.intersect([
      CloudwatchLogsExportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.',
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to true.</p> <p>For a list of valid engine versions, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html">Engine Releases for Amazon Neptune</a>, or call <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.</p>',
        ),
      ),
    ]),
  ),
  AllowMajorVersionUpgrade: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates whether upgrades between different major versions are allowed.</p> <p>Constraints: You must set the allow-major-version-upgrade flag when providing an <code>EngineVersion</code> parameter that uses a different major version than the DB cluster's current version.</p>",
        ),
      ),
    ]),
  ),
  DBInstanceParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB parameter group to apply to all instances of the DB cluster. </p> <note> <p>When you apply a parameter group using <code>DBInstanceParameterGroupName</code>, parameter changes aren't applied during the next maintenance window but instead are applied immediately.</p> </note> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as the target DB cluster version.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is only valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
        ),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        ),
      ),
    ]),
  ),
  ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
})

export type ModifyDBClusterMessage = v.InferOutput<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = v.object({
  DBClusterParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster parameter group to modify.')),
  ]),
  Parameters: v.intersect([
    ParametersListSchema,
    v.pipe(
      v.any(),
      v.description('A list of parameters in the DB cluster parameter group to modify.'),
    ),
  ]),
})

export type ModifyDBClusterParameterGroupMessage = v.InferOutput<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = v.object({
  DBClusterSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the DB cluster snapshot to modify the attributes for.'),
    ),
  ]),
  AttributeName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p>',
      ),
    ),
  ]),
  ValuesToAdd: v.optional(
    v.intersect([
      AttributeValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts.</p>",
        ),
      ),
    ]),
  ),
  ValuesToRemove: v.optional(
    v.intersect([
      AttributeValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account identifiers, or <code>all</code> to remove authorization for any Amazon account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
        ),
      ),
    ]),
  ),
})

export type ModifyDBClusterSnapshotAttributeMessage = v.InferOutput<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      ),
    ),
  ]),
  AllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(v.any(), v.description('Not supported by Neptune.')),
    ]),
  ),
  DBInstanceClass: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>',
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you specify <code>true</code> for the <code>ApplyImmediately</code> parameter.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetGroup</code> </p>',
        ),
      ),
    ]),
  ),
  DBSecurityGroups: v.optional(
    v.intersect([
      DBSecurityGroupNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DBSecurityGroups.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of EC2 VPC security groups to authorize on this DB instance. This change is asynchronously applied as soon as possible.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VpcSecurityGroupIds.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ApplyImmediately: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance.</p> <p> If this parameter is set to <code>false</code>, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  MasterUserPassword: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  DBParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB parameter group to apply to the DB instance. Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. The db instance will NOT be rebooted automatically and the parameter changes will NOT be applied during the next maintenance window.</p> <p>Default: Uses existing setting</p> <p>Constraints: The DB parameter group must be in the same DB parameter group family as this DB instance.</p>",
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: Uses existing setting</p>',
        ),
      ),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The daily time range during which automated backups are created if automated backups are enabled.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format hh24:mi-hh24:mi</p> </li> <li> <p>Must be in Universal Time Coordinated (UTC)</p> </li> <li> <p>Must not conflict with the preferred maintenance window</p> </li> <li> <p>Must be at least 30 minutes</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter will cause a reboot of the DB instance. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>",
        ),
      ),
    ]),
  ),
  MultiAZ: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies if the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.",
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the database engine to upgrade to. Currently, setting this parameter has no effect. To upgrade your database engine to the most recent release, use the <a>ApplyPendingMaintenanceAction</a> API.',
        ),
      ),
    ]),
  ),
  AllowMajorVersionUpgrade: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates that major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.",
        ),
      ),
    ]),
  ),
  AutoMinorVersionUpgrade: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          " Indicates that minor version upgrades are applied automatically to the DB instance during the maintenance window. Changing this parameter doesn't result in an outage except in the following case and the change is asynchronously applied as soon as possible. An outage will result if this parameter is set to <code>true</code> during the maintenance window, and a newer minor version is available, and Neptune has enabled auto patching for that engine version.",
        ),
      ),
    ]),
  ),
  LicenseModel: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported by Neptune.'))]),
  ),
  Iops: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The new Provisioned IOPS (I/O operations per second) value for the instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>",
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  NewDBInstanceIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The new DB instance identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot will occur immediately if you set <code>Apply Immediately</code> to true, or will occur during the next maintenance window if <code>Apply Immediately</code> to false. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        ),
      ),
    ]),
  ),
  StorageType: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported.'))]),
  ),
  TdeCredentialArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN from the key store with which to associate the instance for TDE encryption.',
        ),
      ),
    ]),
  ),
  TdeCredentialPassword: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The password for the given ARN from the key store in order to access the device.',
        ),
      ),
    ]),
  ),
  CACertificateIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the certificate that needs to be associated with the instance.'),
      ),
    ]),
  ),
  Domain: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported.'))])),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        ),
      ),
    ]),
  ),
  MonitoringInterval: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        ),
      ),
    ]),
  ),
  DBPortNumber: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>Your database will restart when you change the <code>DBPortNumber</code> value regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p> Default: <code>8182</code> </p>',
        ),
      ),
    ]),
  ),
  PubliclyAccessible: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('This flag should no longer be used.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  MonitoringRoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        ),
      ),
    ]),
  ),
  DomainIAMRoleName: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported'))]),
  ),
  PromotionTier: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>You can enable IAM database authentication for the following database engines</p> <p>Not applicable. Mapping Amazon IAM accounts to database accounts is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  EnablePerformanceInsights: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  PerformanceInsightsKMSKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  CloudwatchLogsExportConfiguration: v.optional(
    v.intersect([
      CloudwatchLogsExportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
        ),
      ),
    ]),
  ),
})

export type ModifyDBInstanceMessage = v.InferOutput<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBParameterGroupMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      ),
    ),
  ]),
  Parameters: v.intersect([
    ParametersListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An array of parameter names, values, and the apply method for the parameter update. At least one parameter name, value, and apply method must be supplied; subsequent arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the immediate value with dynamic parameters only. You can use the pending-reboot value for both dynamic and static parameters, and changes are applied when you reboot the DB instance without failover.</p> </note>',
      ),
    ),
  ]),
})

export type ModifyDBParameterGroupMessage = v.InferOutput<
  typeof ModifyDBParameterGroupMessageSchema
>

export const ModifyDBSubnetGroupMessageSchema = v.object({
  DBSubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      ),
    ),
  ]),
  DBSubnetGroupDescription: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the DB subnet group.')),
    ]),
  ),
  SubnetIds: v.intersect([
    SubnetIdentifierListSchema,
    v.pipe(v.any(), v.description('The EC2 subnet IDs for the DB subnet group.')),
  ]),
})

export type ModifyDBSubnetGroupMessage = v.InferOutput<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = v.object({
  SubscriptionName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the event notification subscription.')),
  ]),
  SnsTopicArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        ),
      ),
    ]),
  ),
  SourceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
        ),
      ),
    ]),
  ),
  EventCategories: v.optional(
    v.intersect([
      EventCategoriesListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
        ),
      ),
    ]),
  ),
  Enabled: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(' A Boolean value; set to <b>true</b> to activate the subscription.'),
      ),
    ]),
  ),
})

export type ModifyEventSubscriptionMessage = v.InferOutput<
  typeof ModifyEventSubscriptionMessageSchema
>

export const ModifyGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB cluster identifier for the global cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints: Must match the identifier of an existing global database cluster.</p>',
      ),
    ),
  ]),
  NewGlobalClusterIdentifier: v.optional(
    v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A new cluster identifier to assign to the global database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the global database has deletion protection enabled. The global database cannot be deleted when deletion protection is enabled.',
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of the database engine to which you want to upgrade. Changing this parameter will result in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>To list all of the available Neptune engine versions, use the following command:</p>',
        ),
      ),
    ]),
  ),
  AllowMajorVersionUpgrade: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates whether major version upgrades are allowed.</p> <p>Constraints: You must allow major version upgrades if you specify a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version, so you will need to apply any custom parameter groups after completing the upgrade.</p>",
        ),
      ),
    ]),
  ),
})

export type ModifyGlobalClusterMessage = v.InferOutput<typeof ModifyGlobalClusterMessageSchema>

export const PromoteReadReplicaDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Not supported.')),
  ]),
})

export type PromoteReadReplicaDBClusterMessage = v.InferOutput<
  typeof PromoteReadReplicaDBClusterMessageSchema
>

export const RebootDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      ),
    ),
  ]),
  ForceFailover: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> When <code>true</code>, the reboot is conducted through a MultiAZ failover.</p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for MultiAZ.</p>",
        ),
      ),
    ]),
  ),
})

export type RebootDBInstanceMessage = v.InferOutput<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the Neptune global database from which to detach the specified Neptune DB cluster.',
      ),
    ),
  ]),
  DbClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) identifying the cluster to be detached from the Neptune global database cluster.',
      ),
    ),
  ]),
})

export type RemoveFromGlobalClusterMessage = v.InferOutput<
  typeof RemoveFromGlobalClusterMessageSchema
>

export const RemoveRoleFromDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster to disassociate the IAM role from.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.',
        ),
      ),
    ]),
  ),
})

export type RemoveRoleFromDBClusterMessage = v.InferOutput<
  typeof RemoveRoleFromDBClusterMessageSchema
>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = v.object({
  SubscriptionName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the event notification subscription you want to remove a source identifier from.',
      ),
    ),
  ]),
  SourceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
      ),
    ),
  ]),
})

export type RemoveSourceIdentifierFromSubscriptionMessage = v.InferOutput<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Neptune resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    KeyListSchema,
    v.pipe(v.any(), v.description('The tag key (name) of the tag to be removed.')),
  ]),
})

export type RemoveTagsFromResourceMessage = v.InferOutput<
  typeof RemoveTagsFromResourceMessageSchema
>

export const ResetDBClusterParameterGroupMessageSchema = v.object({
  DBClusterParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster parameter group to reset.')),
  ]),
  ResetAllParameters: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that is set to <code>true</code> to reset all parameters in the DB cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
        ),
      ),
    ]),
  ),
})

export type ResetDBClusterParameterGroupMessage = v.InferOutput<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const ResetDBParameterGroupMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      ),
    ),
  ]),
  ResetAllParameters: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether (<code>true</code>) or not (<code>false</code>) to reset all parameters in the DB parameter group to default values.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
        ),
      ),
    ]),
  ),
})

export type ResetDBParameterGroupMessage = v.InferOutput<typeof ResetDBParameterGroupMessageSchema>

export const RestoreDBClusterFromSnapshotMessageSchema = v.object({
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZonesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the list of EC2 Availability Zones that instances in the restored DB cluster can be created in.',
        ),
      ),
    ]),
  ),
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
      ),
    ),
  ]),
  SnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul>',
      ),
    ),
  ]),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p>',
      ),
    ),
  ]),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The version of the database engine to use for the new DB cluster.'),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        ),
      ),
    ]),
  ),
  DatabaseName: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Not supported.'))]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('A list of VPC security groups that the new DB cluster will belong to.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the restored DB cluster.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs.',
        ),
      ),
    ]),
  ),
  DBClusterParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
        ),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <i>If set to <code>true</code>, tags are copied to any snapshot of the restored DB cluster that is created.</i> ',
        ),
      ),
    ]),
  ),
  ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
})

export type RestoreDBClusterFromSnapshotMessage = v.InferOutput<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
      ),
    ),
  ]),
  RestoreType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
        ),
      ),
    ]),
  ),
  SourceDBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      ),
    ),
  ]),
  RestoreToTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter is not provided</p> </li> <li> <p>Cannot be specified if <code>UseLatestRestorableTime</code> parameter is true</p> </li> <li> <p>Cannot be specified if <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
        ),
      ),
    ]),
  ),
  UseLatestRestorableTime: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that is set to <code>true</code> to restore the DB cluster to the latest restorable backup time, and <code>false</code> otherwise.</p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if <code>RestoreToTime</code> parameter is provided.</p>',
        ),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' <i>(Not supported by Neptune)</i> ')),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('A list of VPC security groups that the new DB cluster belongs to.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be applied to the restored DB cluster.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different than the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that is not encrypted, then the restore request is rejected.</p>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of logs that the restored DB cluster is to export to CloudWatch Logs.',
        ),
      ),
    ]),
  ),
  DBClusterParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
        ),
      ),
    ]),
  ),
  ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
})

export type RestoreDBClusterToPointInTimeMessage = v.InferOutput<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const StartDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the Neptune DB cluster to be started. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type StartDBClusterMessage = v.InferOutput<typeof StartDBClusterMessageSchema>

export const StopDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the Neptune DB cluster to be stopped. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type StopDBClusterMessage = v.InferOutput<typeof StopDBClusterMessageSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddRoleToDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    RoleArn: v.string(),
    FeatureName: v.optional(v.string()),
    Action: v.literal('AddRoleToDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddRoleToDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.string(),
    SourceIdentifier: v.string(),
    Action: v.literal('AddSourceIdentifierToSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: v.object({
    Action: v.literal('AddSourceIdentifierToSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAddTagsToResourceHandler = defineHandler({
  query: v.object({
    ResourceName: v.string(),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.intersect([TagSchema, v.any()])),
    ),
    Action: v.literal('AddTagsToResource'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddTagsToResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('AddTagsToResource'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: v.object({
    ResourceIdentifier: v.string(),
    ApplyAction: v.string(),
    OptInType: v.string(),
    Action: v.literal('ApplyPendingMaintenanceAction'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('ApplyPendingMaintenanceAction'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    SourceDBClusterParameterGroupIdentifier: v.string(),
    TargetDBClusterParameterGroupIdentifier: v.string(),
    TargetDBClusterParameterGroupDescription: v.string(),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CopyDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('CopyDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCopyDBClusterSnapshotHandler = defineHandler({
  query: v.object({
    SourceDBClusterSnapshotIdentifier: v.string(),
    TargetDBClusterSnapshotIdentifier: v.string(),
    KmsKeyId: v.optional(v.string()),
    PreSignedUrl: v.optional(v.string()),
    CopyTags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CopyDBClusterSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCopyDBClusterSnapshotHandler = defineHandler({
  query: v.object({ Action: v.literal('CopyDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCopyDBParameterGroupHandler = defineHandler({
  query: v.object({
    SourceDBParameterGroupIdentifier: v.string(),
    TargetDBParameterGroupIdentifier: v.string(),
    TargetDBParameterGroupDescription: v.string(),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CopyDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCopyDBParameterGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('CopyDBParameterGroup'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBClusterHandler = defineHandler({
  query: v.object({
    AvailabilityZones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    BackupRetentionPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    CharacterSetName: v.optional(v.string()),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    DatabaseName: v.optional(v.string()),
    DBClusterIdentifier: v.string(),
    DBClusterParameterGroupName: v.optional(v.string()),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    DBSubnetGroupName: v.optional(v.string()),
    Engine: v.string(),
    EngineVersion: v.optional(v.string()),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MasterUsername: v.optional(v.string()),
    MasterUserPassword: v.optional(v.string()),
    OptionGroupName: v.optional(v.string()),
    PreferredBackupWindow: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
    ReplicationSourceIdentifier: v.optional(v.string()),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    StorageEncrypted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    KmsKeyId: v.optional(v.string()),
    PreSignedUrl: v.optional(v.string()),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ServerlessV2ScalingConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MinCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                ),
              ),
            ]),
            MaxCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
      ),
    ),
    GlobalClusterIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    ),
    Action: v.literal('CreateDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBClusterEndpointHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    DBClusterEndpointIdentifier: v.string(),
    EndpointType: v.string(),
    StaticMembers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    ExcludedMembers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBClusterEndpointHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.string(),
    DBParameterGroupFamily: v.string(),
    Description: v.string(),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBClusterSnapshotHandler = defineHandler({
  query: v.object({
    DBClusterSnapshotIdentifier: v.string(),
    DBClusterIdentifier: v.string(),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateDBClusterSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBClusterSnapshotHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateDBClusterSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBInstanceHandler = defineHandler({
  query: v.object({
    DBName: v.optional(v.string()),
    DBInstanceIdentifier: v.string(),
    AllocatedStorage: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBInstanceClass: v.string(),
    Engine: v.string(),
    MasterUsername: v.optional(v.string()),
    MasterUserPassword: v.optional(v.string()),
    DBSecurityGroups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    AvailabilityZone: v.optional(v.string()),
    DBSubnetGroupName: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
    DBParameterGroupName: v.optional(v.string()),
    BackupRetentionPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PreferredBackupWindow: v.optional(v.string()),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MultiAZ: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EngineVersion: v.optional(v.string()),
    AutoMinorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    LicenseModel: v.optional(v.string()),
    Iops: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    OptionGroupName: v.optional(v.string()),
    CharacterSetName: v.optional(v.string()),
    PubliclyAccessible: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    DBClusterIdentifier: v.string(),
    StorageType: v.optional(v.string()),
    TdeCredentialArn: v.optional(v.string()),
    TdeCredentialPassword: v.optional(v.string()),
    StorageEncrypted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    KmsKeyId: v.optional(v.string()),
    Domain: v.optional(v.string()),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MonitoringInterval: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MonitoringRoleArn: v.optional(v.string()),
    DomainIAMRoleName: v.optional(v.string()),
    PromotionTier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Timezone: v.optional(v.string()),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EnablePerformanceInsights: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PerformanceInsightsKMSKeyId: v.optional(v.string()),
    EnableCloudwatchLogsExports: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('CreateDBInstance'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBInstanceHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateDBInstance'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBParameterGroupHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.string(),
    DBParameterGroupFamily: v.string(),
    Description: v.string(),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateDBSubnetGroupHandler = defineHandler({
  query: v.object({
    DBSubnetGroupName: v.string(),
    DBSubnetGroupDescription: v.string(),
    SubnetIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.intersect([StringSchema, v.any()])),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateDBSubnetGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateDBSubnetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateEventSubscriptionHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.string(),
    SnsTopicArn: v.string(),
    SourceType: v.optional(v.string()),
    EventCategories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    SourceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    Action: v.literal('CreateEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateEventSubscriptionHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateGlobalClusterHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    SourceDBClusterIdentifier: v.optional(v.string()),
    Engine: v.optional(v.string()),
    EngineVersion: v.optional(v.string()),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    StorageEncrypted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('CreateGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateGlobalClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateGlobalCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    SkipFinalSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    FinalDBSnapshotIdentifier: v.optional(v.string()),
    Action: v.literal('DeleteDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBClusterEndpointHandler = defineHandler({
  query: v.object({
    DBClusterEndpointIdentifier: v.string(),
    Action: v.literal('DeleteDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBClusterEndpointHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.string(),
    Action: v.literal('DeleteDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: v.object({
    DBClusterSnapshotIdentifier: v.string(),
    Action: v.literal('DeleteDBClusterSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteDBClusterSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBInstanceHandler = defineHandler({
  query: v.object({
    DBInstanceIdentifier: v.string(),
    SkipFinalSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    FinalDBSnapshotIdentifier: v.optional(v.string()),
    Action: v.literal('DeleteDBInstance'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBInstanceHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteDBInstance'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBParameterGroupHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.string(),
    Action: v.literal('DeleteDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteDBSubnetGroupHandler = defineHandler({
  query: v.object({
    DBSubnetGroupName: v.string(),
    Action: v.literal('DeleteDBSubnetGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteDBSubnetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteDBSubnetGroup'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteEventSubscriptionHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.string(),
    Action: v.literal('DeleteEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteEventSubscriptionHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteGlobalClusterHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    Action: v.literal('DeleteGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteGlobalClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.optional(v.string()),
    DBClusterEndpointIdentifier: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterEndpoints'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterEndpoints'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterParameterGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterParameterGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClusterParametersHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.string(),
    Source: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClusterParametersHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: v.object({
    DBClusterSnapshotIdentifier: v.string(),
    Action: v.literal('DescribeDBClusterSnapshotAttributes'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeDBClusterSnapshotAttributes'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.optional(v.string()),
    DBClusterSnapshotIdentifier: v.optional(v.string()),
    SnapshotType: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    IncludeShared: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    IncludePublic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeDBClusterSnapshots'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusterSnapshots'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBClustersHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBClustersHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBClusters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBEngineVersionsHandler = defineHandler({
  query: v.object({
    Engine: v.optional(v.string()),
    EngineVersion: v.optional(v.string()),
    DBParameterGroupFamily: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    DefaultOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ListSupportedCharacterSets: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ListSupportedTimezones: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DescribeDBEngineVersions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBEngineVersionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBEngineVersions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBInstancesHandler = defineHandler({
  query: v.object({
    DBInstanceIdentifier: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBInstances'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBInstancesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBInstances'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBParameterGroupsHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBParameterGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBParameterGroupsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBParameterGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBParametersHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.string(),
    Source: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBParametersHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: v.object({
    DBSubnetGroupName: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBSubnetGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeDBSubnetGroups'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: v.object({
    DBParameterGroupFamily: v.string(),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEngineDefaultClusterParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeEngineDefaultClusterParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: v.object({
    DBParameterGroupFamily: v.string(),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEngineDefaultParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEngineDefaultParameters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeEventCategoriesHandler = defineHandler({
  query: v.object({
    SourceType: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    Action: v.literal('DescribeEventCategories'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeEventCategoriesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeEventCategories'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeEventSubscriptionsHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEventSubscriptions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeEventSubscriptionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEventSubscriptions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeEventsHandler = defineHandler({
  query: v.object({
    SourceIdentifier: v.optional(v.string()),
    SourceType: v.optional(
      v.picklist([
        'db-instance',
        'db-parameter-group',
        'db-security-group',
        'db-snapshot',
        'db-cluster',
        'db-cluster-snapshot',
      ]),
    ),
    StartTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    EndTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    Duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    EventCategories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEvents'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeEventsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeEvents'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeGlobalClustersHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeGlobalClusters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeGlobalClustersHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeGlobalClusters'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: v.object({
    Engine: v.string(),
    EngineVersion: v.optional(v.string()),
    DBInstanceClass: v.optional(v.string()),
    LicenseModel: v.optional(v.string()),
    Vpc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeOrderableDBInstanceOptions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeOrderableDBInstanceOptions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: v.object({
    ResourceIdentifier: v.optional(v.string()),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    Marker: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribePendingMaintenanceActions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribePendingMaintenanceActions'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: v.object({
    DBInstanceIdentifier: v.string(),
    Action: v.literal('DescribeValidDBInstanceModifications'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeValidDBInstanceModifications'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionFailoverDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.optional(v.string()),
    TargetDBInstanceIdentifier: v.optional(v.string()),
    Action: v.literal('FailoverDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionFailoverDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionFailoverGlobalClusterHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    TargetDbClusterIdentifier: v.string(),
    Action: v.literal('FailoverGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionFailoverGlobalClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('FailoverGlobalCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: v.object({
    ResourceName: v.string(),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                ]),
              }),
              v.description('This type is not currently supported.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    Action: v.literal('ListTagsForResource'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    NewDBClusterIdentifier: v.optional(v.string()),
    ApplyImmediately: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    BackupRetentionPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBClusterParameterGroupName: v.optional(v.string()),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MasterUserPassword: v.optional(v.string()),
    OptionGroupName: v.optional(v.string()),
    PreferredBackupWindow: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    CloudwatchLogsExportConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            EnableLogTypes: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(StringSchema),
              ),
              v.pipe(v.any(), v.description('The list of log types to enable.')),
            ]),
            DisableLogTypes: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(StringSchema),
              ),
              v.pipe(v.any(), v.description('The list of log types to disable.')),
            ]),
          }),
        ),
        v.description(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        ),
      ),
    ),
    EngineVersion: v.optional(v.string()),
    AllowMajorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    DBInstanceParameterGroupName: v.optional(v.string()),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ServerlessV2ScalingConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MinCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                ),
              ),
            ]),
            MaxCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
      ),
    ),
    Action: v.literal('ModifyDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBClusterEndpointHandler = defineHandler({
  query: v.object({
    DBClusterEndpointIdentifier: v.string(),
    EndpointType: v.optional(v.string()),
    StaticMembers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    ExcludedMembers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    Action: v.literal('ModifyDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBClusterEndpointHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyDBClusterEndpoint'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.string(),
    Parameters: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                ParameterName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
                ]),
                ParameterValue: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
                ]),
                Description: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Provides a description of the parameter.')),
                ]),
                Source: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
                ]),
                ApplyType: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the engine specific parameters type.')),
                ]),
                DataType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the valid data type for the parameter.'),
                  ),
                ]),
                AllowedValues: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the valid range of values for the parameter.'),
                  ),
                ]),
                IsModifiable: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                    ),
                  ),
                ]),
                MinimumEngineVersion: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The earliest engine version to which the parameter can apply.'),
                  ),
                ]),
                ApplyMethod: v.intersect([
                  ApplyMethodSchema,
                  v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
                ]),
              }),
            ),
            v.description('Specifies a parameter.'),
          ),
          v.any(),
        ]),
      ),
    ),
    Action: v.literal('ModifyDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: v.object({
    DBClusterSnapshotIdentifier: v.string(),
    AttributeName: v.string(),
    ValuesToAdd: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    ValuesToRemove: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Action: v.literal('ModifyDBClusterSnapshotAttribute'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyDBClusterSnapshotAttribute'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBInstanceHandler = defineHandler({
  query: v.object({
    DBInstanceIdentifier: v.string(),
    AllocatedStorage: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBInstanceClass: v.optional(v.string()),
    DBSubnetGroupName: v.optional(v.string()),
    DBSecurityGroups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    ApplyImmediately: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MasterUserPassword: v.optional(v.string()),
    DBParameterGroupName: v.optional(v.string()),
    BackupRetentionPeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PreferredBackupWindow: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
    MultiAZ: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EngineVersion: v.optional(v.string()),
    AllowMajorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    LicenseModel: v.optional(v.string()),
    Iops: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    OptionGroupName: v.optional(v.string()),
    NewDBInstanceIdentifier: v.optional(v.string()),
    StorageType: v.optional(v.string()),
    TdeCredentialArn: v.optional(v.string()),
    TdeCredentialPassword: v.optional(v.string()),
    CACertificateIdentifier: v.optional(v.string()),
    Domain: v.optional(v.string()),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MonitoringInterval: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBPortNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PubliclyAccessible: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MonitoringRoleArn: v.optional(v.string()),
    DomainIAMRoleName: v.optional(v.string()),
    PromotionTier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EnablePerformanceInsights: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PerformanceInsightsKMSKeyId: v.optional(v.string()),
    CloudwatchLogsExportConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            EnableLogTypes: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(StringSchema),
              ),
              v.pipe(v.any(), v.description('The list of log types to enable.')),
            ]),
            DisableLogTypes: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(StringSchema),
              ),
              v.pipe(v.any(), v.description('The list of log types to disable.')),
            ]),
          }),
        ),
        v.description(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        ),
      ),
    ),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('ModifyDBInstance'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBInstanceHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBParameterGroupHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.string(),
    Parameters: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                ParameterName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
                ]),
                ParameterValue: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
                ]),
                Description: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Provides a description of the parameter.')),
                ]),
                Source: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
                ]),
                ApplyType: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Specifies the engine specific parameters type.')),
                ]),
                DataType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the valid data type for the parameter.'),
                  ),
                ]),
                AllowedValues: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies the valid range of values for the parameter.'),
                  ),
                ]),
                IsModifiable: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                    ),
                  ),
                ]),
                MinimumEngineVersion: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The earliest engine version to which the parameter can apply.'),
                  ),
                ]),
                ApplyMethod: v.intersect([
                  ApplyMethodSchema,
                  v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
                ]),
              }),
            ),
            v.description('Specifies a parameter.'),
          ),
          v.any(),
        ]),
      ),
    ),
    Action: v.literal('ModifyDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyDBSubnetGroupHandler = defineHandler({
  query: v.object({
    DBSubnetGroupName: v.string(),
    DBSubnetGroupDescription: v.optional(v.string()),
    SubnetIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.intersect([StringSchema, v.any()])),
    ),
    Action: v.literal('ModifyDBSubnetGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyDBSubnetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyDBSubnetGroup'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyEventSubscriptionHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.string(),
    SnsTopicArn: v.optional(v.string()),
    SourceType: v.optional(v.string()),
    EventCategories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('ModifyEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyEventSubscriptionHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyEventSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyGlobalClusterHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    NewGlobalClusterIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    ),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EngineVersion: v.optional(v.string()),
    AllowMajorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('ModifyGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyGlobalClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyGlobalCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    Action: v.literal('PromoteReadReplicaDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: v.object({
    Action: v.literal('PromoteReadReplicaDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRebootDBInstanceHandler = defineHandler({
  query: v.object({
    DBInstanceIdentifier: v.string(),
    ForceFailover: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('RebootDBInstance'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRebootDBInstanceHandler = defineHandler({
  query: v.object({ Action: v.literal('RebootDBInstance'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveFromGlobalClusterHandler = defineHandler({
  query: v.object({
    GlobalClusterIdentifier: v.pipe(
      v.string(),
      v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    DbClusterIdentifier: v.string(),
    Action: v.literal('RemoveFromGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveFromGlobalClusterHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveFromGlobalCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    RoleArn: v.string(),
    FeatureName: v.optional(v.string()),
    Action: v.literal('RemoveRoleFromDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveRoleFromDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: v.object({
    SubscriptionName: v.string(),
    SourceIdentifier: v.string(),
    Action: v.literal('RemoveSourceIdentifierFromSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveSourceIdentifierFromSubscription'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveTagsFromResourceHandler = defineHandler({
  query: v.object({
    ResourceName: v.string(),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
    Action: v.literal('RemoveTagsFromResource'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveTagsFromResourceHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveTagsFromResource'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionResetDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    DBClusterParameterGroupName: v.string(),
    ResetAllParameters: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  ParameterName: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
                  ]),
                  ParameterValue: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
                  ]),
                  Description: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Provides a description of the parameter.')),
                  ]),
                  Source: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
                  ]),
                  ApplyType: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the engine specific parameters type.'),
                    ),
                  ]),
                  DataType: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the valid data type for the parameter.'),
                    ),
                  ]),
                  AllowedValues: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the valid range of values for the parameter.'),
                    ),
                  ]),
                  IsModifiable: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                      ),
                    ),
                  ]),
                  MinimumEngineVersion: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The earliest engine version to which the parameter can apply.',
                      ),
                    ),
                  ]),
                  ApplyMethod: v.intersect([
                    ApplyMethodSchema,
                    v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
                  ]),
                }),
              ),
              v.description('Specifies a parameter.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    Action: v.literal('ResetDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionResetDBClusterParameterGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('ResetDBClusterParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionResetDBParameterGroupHandler = defineHandler({
  query: v.object({
    DBParameterGroupName: v.string(),
    ResetAllParameters: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Parameters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  ParameterName: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
                  ]),
                  ParameterValue: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
                  ]),
                  Description: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Provides a description of the parameter.')),
                  ]),
                  Source: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
                  ]),
                  ApplyType: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the engine specific parameters type.'),
                    ),
                  ]),
                  DataType: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the valid data type for the parameter.'),
                    ),
                  ]),
                  AllowedValues: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description('Specifies the valid range of values for the parameter.'),
                    ),
                  ]),
                  IsModifiable: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                      ),
                    ),
                  ]),
                  MinimumEngineVersion: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The earliest engine version to which the parameter can apply.',
                      ),
                    ),
                  ]),
                  ApplyMethod: v.intersect([
                    ApplyMethodSchema,
                    v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
                  ]),
                }),
              ),
              v.description('Specifies a parameter.'),
            ),
            v.any(),
          ]),
        ),
      ),
    ),
    Action: v.literal('ResetDBParameterGroup'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionResetDBParameterGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('ResetDBParameterGroup'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: v.object({
    AvailabilityZones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    DBClusterIdentifier: v.string(),
    SnapshotIdentifier: v.string(),
    Engine: v.string(),
    EngineVersion: v.optional(v.string()),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBSubnetGroupName: v.optional(v.string()),
    DatabaseName: v.optional(v.string()),
    OptionGroupName: v.optional(v.string()),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    KmsKeyId: v.optional(v.string()),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    DBClusterParameterGroupName: v.optional(v.string()),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ServerlessV2ScalingConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MinCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                ),
              ),
            ]),
            MaxCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
      ),
    ),
    Action: v.literal('RestoreDBClusterFromSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: v.object({
    Action: v.literal('RestoreDBClusterFromSnapshot'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    RestoreType: v.optional(v.string()),
    SourceDBClusterIdentifier: v.string(),
    RestoreToTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    UseLatestRestorableTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DBSubnetGroupName: v.optional(v.string()),
    OptionGroupName: v.optional(v.string()),
    VpcSecurityGroupIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([TagSchema, v.any()])),
      ),
    ),
    KmsKeyId: v.optional(v.string()),
    EnableIAMDatabaseAuthentication: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    ),
    DBClusterParameterGroupName: v.optional(v.string()),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ServerlessV2ScalingConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MinCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                ),
              ),
            ]),
            MaxCapacity: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
      ),
    ),
    Action: v.literal('RestoreDBClusterToPointInTime'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: v.object({
    Action: v.literal('RestoreDBClusterToPointInTime'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionStartDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    Action: v.literal('StartDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionStartDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('StartDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionStopDBClusterHandler = defineHandler({
  query: v.object({
    DBClusterIdentifier: v.string(),
    Action: v.literal('StopDBCluster'),
    Version: v.literal('2014-10-31'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionStopDBClusterHandler = defineHandler({
  query: v.object({ Action: v.literal('StopDBCluster'), Version: v.literal('2014-10-31') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
