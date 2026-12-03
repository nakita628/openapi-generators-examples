import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
            'The Amazon Web Services customer account that is associated with the Amazon DocumentDB event notification subscription.',
          ),
        ),
      ]),
      CustSubscriptionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon DocumentDB event notification subscription ID.')),
      ]),
      SnsTopicArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The topic ARN of the Amazon DocumentDB event notification subscription.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the Amazon DocumentDB event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: <code>creating</code>, <code>modifying</code>, <code>deleting</code>, <code>active</code>, <code>no-permission</code>, <code>topic-not-exist</code> </p> <p>The <code>no-permission</code> status indicates that Amazon DocumentDB no longer has permission to post to the SNS topic. The <code>topic-not-exist</code> status indicates that the topic was deleted after the subscription was created.</p>',
          ),
        ),
      ]),
      SubscriptionCreationTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the Amazon DocumentDB event notification subscription was created.',
          ),
        ),
      ]),
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source type for the Amazon DocumentDB event notification subscription.',
          ),
        ),
      ]),
      SourceIdsList: v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of source IDs for the Amazon DocumentDB event notification subscription.',
          ),
        ),
      ]),
      EventCategoriesList: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of event categories for the Amazon DocumentDB event notification subscription.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the subscription is enabled. A value of <code>true</code> indicates that the subscription is enabled.',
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
  v.description('Detailed information about an event to which you have subscribed.'),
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
            "The required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Metadata assigned to an Amazon DocumentDB resource consisting of a key-value pair.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = v.any()

export type DBInstanceNotFoundFault = v.InferOutput<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = v.any()

export type DBSnapshotNotFoundFault = v.InferOutput<typeof DBSnapshotNotFoundFaultSchema>

export const DBClusterNotFoundFaultSchema = v.any()

export type DBClusterNotFoundFault = v.InferOutput<typeof DBClusterNotFoundFaultSchema>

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
            'The effective date when the pending maintenance action is applied to the resource.',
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
          v.description(
            'The Amazon Resource Name (ARN) of the resource that has pending maintenance actions.',
          ),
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
  v.description('Represents the output of <a>ApplyPendingMaintenanceAction</a>. '),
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

export const InvalidDBClusterStateFaultSchema = v.any()

export type InvalidDBClusterStateFault = v.InferOutput<typeof InvalidDBClusterStateFaultSchema>

export const InvalidDBInstanceStateFaultSchema = v.any()

export type InvalidDBInstanceStateFault = v.InferOutput<typeof InvalidDBInstanceStateFaultSchema>

export const DBClusterParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the name of the cluster parameter group.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the name of the parameter group family that this cluster parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the customer-specified description for this cluster parameter group.',
          ),
        ),
      ]),
      DBClusterParameterGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the cluster parameter group.'),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about a cluster parameter group. '),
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
            'Provides the list of Amazon EC2 Availability Zones that instances in the cluster snapshot can be restored in.',
          ),
        ),
      ]),
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the identifier for the cluster snapshot.')),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the cluster identifier of the cluster that this cluster snapshot was created from.',
          ),
        ),
      ]),
      SnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Provides the time when the snapshot was taken, in UTC.')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the database engine.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of this cluster snapshot.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that the cluster was listening on at the time of the snapshot.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the virtual private cloud (VPC) ID that is associated with the cluster snapshot.',
          ),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the master user name for the cluster snapshot.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the version of the database engine for this cluster snapshot.'),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the type of the cluster snapshot.')),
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
        v.pipe(v.any(), v.description('Specifies whether the cluster snapshot is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster snapshot.',
          ),
        ),
      ]),
      DBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the cluster snapshot.')),
      ]),
      SourceDBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the cluster snapshot was copied from a source cluster snapshot, the ARN for the source cluster snapshot; otherwise, a null value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about a cluster snapshot. '),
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

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptional = v.InferOutput<typeof IntegerOptionalSchema>

export const ReadReplicaIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ReadReplicaIdentifierList = v.InferOutput<typeof ReadReplicaIdentifierListSchema>

export const DBClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the instance identifier for this member of the cluster.'),
        ),
      ]),
      IsClusterWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that is <code>true</code> if the cluster member is the primary instance for the cluster and <code>false</code> otherwise.',
          ),
        ),
      ]),
      DBClusterParameterGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the cluster parameter group for this member of the DB cluster.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an instance that is part of a cluster.'),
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
    'Used as a response element for queries on virtual private cloud (VPC) security group membership.',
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
            'The Amazon Resource Name (ARN) of the IAMrole that is associated with the DB cluster.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the state of association between the IAMrole and the cluster. The <code>Status</code> property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The IAMrole ARN is associated with the cluster and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - The IAMrole ARN is being associated with the cluster.</p> </li> <li> <p> <code>INVALID</code> - The IAMrole ARN is associated with the cluster, but the cluster cannot assume the IAMrole to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an Identity and Access Management (IAM) role that is associated with a cluster.',
  ),
)

export type DBClusterRole = v.InferOutput<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = v.array(v.intersect([DBClusterRoleSchema, v.any()]))

export type DBClusterRoles = v.InferOutput<typeof DBClusterRolesSchema>

export const LogTypeListSchema = v.array(StringSchema)

export type LogTypeList = v.InferOutput<typeof LogTypeListSchema>

export const DBClusterSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the number of days for which automatic snapshots are retained.'),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied cluster identifier. This identifier is the unique key that identifies a cluster.',
          ),
        ),
      ]),
      DBClusterParameterGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the cluster parameter group for the cluster.'),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information on the subnet group that is associated with the cluster, including the name, description, and subnets in the subnet group.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this cluster.')),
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
            'The earliest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection endpoint for the primary instance of the cluster.',
          ),
        ),
      ]),
      ReaderEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reader endpoint for the cluster. The reader endpoint for a cluster load balances connections across the Amazon DocumentDB replicas that are available in a cluster. As clients request new connections to the reader endpoint, Amazon DocumentDB distributes the connection requests among the Amazon DocumentDB replicas in the cluster. This functionality can help balance your read workload across multiple Amazon DocumentDB replicas in your cluster. </p> <p>If a failover occurs, and the Amazon DocumentDB replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Amazon DocumentDB replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the cluster has instances in multiple Availability Zones.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the name of the database engine to be used for this cluster.'),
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
        v.pipe(v.any(), v.description('Contains the master user name for the cluster.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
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
        v.pipe(
          v.any(),
          v.description(
            'Contains the identifier of the source cluster if this cluster is a secondary cluster.',
          ),
        ),
      ]),
      ReadReplicaIdentifiers: v.intersect([
        ReadReplicaIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more identifiers of the secondary clusters that are associated with this cluster.',
          ),
        ),
      ]),
      DBClusterMembers: v.intersect([
        DBClusterMemberListSchema,
        v.pipe(v.any(), v.description('Provides the list of instances that make up the cluster.')),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of virtual private cloud (VPC) security groups that the cluster belongs to.',
          ),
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
        v.pipe(v.any(), v.description('Specifies whether the cluster is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster.',
          ),
        ),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the cluster. This identifier is found in CloudTrail log entries whenever the KMS key for the cluster is accessed.',
          ),
        ),
      ]),
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the cluster.')),
      ]),
      AssociatedRoles: v.intersect([
        DBClusterRolesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of the Identity and Access Management (IAM) roles that are associated with the cluster. (IAM) roles that are associated with a cluster grant permission for the cluster to access other Amazon Web Services services on your behalf.',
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
            'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of log types that this cluster is configured to export to Amazon CloudWatch Logs.',
          ),
        ),
      ]),
      DeletionProtection: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about a cluster. '),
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
        v.pipe(v.any(), v.description('Specifies the DNS address of the instance.')),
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
    'Network information for accessing a cluster or instance. Client programs must specify a valid endpoint to access these Amazon DocumentDB resources.',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Availability Zone.')),
      ]),
    }),
  ),
  v.description('Information about an Availability Zone.'),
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
        v.pipe(v.any(), v.description('Specifies the Availability Zone for the subnet.')),
      ]),
      SubnetStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of the subnet.')),
      ]),
    }),
  ),
  v.description(' Detailed information about a subnet. '),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(v.intersect([SubnetSchema, v.any()]))

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const DBSubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the subnet group.')),
      ]),
      DBSubnetGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the description of the subnet group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the virtual private cloud (VPC) ID of the subnet group.'),
        ),
      ]),
      SubnetGroupStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the status of the subnet group.')),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about one or more subnets within a subnet group.'),
        ),
      ]),
      DBSubnetGroupArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB subnet group.')),
      ]),
    }),
  ),
  v.description('Detailed information about a subnet group. '),
)

export type DBSubnetGroup = v.InferOutput<typeof DBSubnetGroupSchema>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptional = v.InferOutput<typeof BooleanOptionalSchema>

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
            'Log types that are in the process of being enabled. After they are enabled, these log types are exported to Amazon CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
  ),
)

export type PendingCloudwatchLogsExports = v.InferOutput<typeof PendingCloudwatchLogsExportsSchema>

export const PendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>DBInstanceClass</code> for the instance that will be applied or is currently being applied. ',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>AllocatedStorage</code> size for then instance that will be applied or is currently being applied. ',
          ),
        ),
      ]),
      MasterUserPassword: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the pending or currently in-progress change of the master credentials for the instance.',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Specifies the pending port for the instance.')),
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
            'Indicates that the Single-AZ instance is to change to a Multi-AZ deployment.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The license model for the instance.</p> <p>Valid values: <code>license-included</code>, <code>bring-your-own-license</code>, <code>general-public-license</code> </p>',
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the new Provisioned IOPS value for the instance that will be applied or is currently being applied.',
          ),
        ),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contains the new <code>DBInstanceIdentifier</code> for the instance that will be applied or is currently being applied. ',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the storage type to be associated with the instance.'),
        ),
      ]),
      CACertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the identifier of the certificate authority (CA) certificate for the DB instance.',
          ),
        ),
      ]),
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new subnet group for the instance. ')),
      ]),
      PendingCloudwatchLogsExports: v.intersect([
        PendingCloudwatchLogsExportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    " One or more modified settings for an instance. These modified settings have been requested, but haven't been applied yet.",
  ),
)

export type PendingModifiedValues = v.InferOutput<typeof PendingModifiedValuesSchema>

export const DBInstanceStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      StatusType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This value is currently "<code>read replication</code>."')),
      ]),
      Normal: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that is <code>true</code> if the instance is operating normally, or <code>false</code> if the instance is in an error state.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the instance. For a <code>StatusType</code> of read replica, the values can be <code>replicating</code>, error, <code>stopped</code>, or <code>terminated</code>.',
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
  v.description('Provides a list of status information for an instance.'),
)

export type DBInstanceStatusInfo = v.InferOutput<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = v.array(
  v.intersect([DBInstanceStatusInfoSchema, v.any()]),
)

export type DBInstanceStatusInfoList = v.InferOutput<typeof DBInstanceStatusInfoListSchema>

export const DBInstanceSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-provided database identifier. This identifier is the unique key that identifies an instance.',
          ),
        ),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the compute and memory capacity class of the instance.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the name of the database engine to be used for this instance.'),
        ),
      ]),
      DBInstanceStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this database.')),
      ]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('Specifies the connection endpoint.')),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Provides the date and time that the instance was created.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the number of days for which automatic snapshots are retained.'),
        ),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of VPC security group elements that the instance belongs to.',
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the Availability Zone that the instance is located in.',
          ),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        DBSubnetGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information on the subnet group that is associated with the instance, including the name, description, and subnets in the subnet group.',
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
            'Specifies that changes to the instance are pending. This element is included only when changes are pending. Specific changes are identified by subelements.',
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
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Does not apply. This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
          ),
        ),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Not supported. Amazon DocumentDB does not currently support public endpoints. The value of <code>PubliclyAccessible</code> is always <code>false</code>.',
          ),
        ),
      ]),
      StatusInfos: v.intersect([
        DBInstanceStatusInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a read replica. If the instance is not a read replica, this is blank.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the name of the cluster that the instance is a member of if the instance is a member of a cluster.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether or not the instance is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted instance. ',
          ),
        ),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the instance. This identifier is found in CloudTrail log entries whenever the KMS key for the instance is accessed.',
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
      CopyTagsToSnapshot: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.',
          ),
        ),
      ]),
      DBInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the instance.')),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of log types that this instance is configured to export to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Detailed information about an instance. '),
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

export const StorageTypeNotSupportedFaultSchema = v.any()

export type StorageTypeNotSupportedFault = v.InferOutput<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = v.any()

export type AuthorizationNotFoundFault = v.InferOutput<typeof AuthorizationNotFoundFaultSchema>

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

export const GlobalClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type GlobalClusterIdentifier = v.InferOutput<typeof GlobalClusterIdentifierSchema>

export const ReadersArnListSchema = v.array(StringSchema)

export type ReadersArnList = v.InferOutput<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for each Amazon DocumentDB cluster.'),
        ),
      ]),
      Readers: v.intersect([
        ReadersArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global cluster.',
          ),
        ),
      ]),
      IsWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether the Amazon DocumentDB cluster is the primary cluster (that is, has read-write capability) for the Amazon DocumentDB global cluster with which it is associated. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A data structure with information about any primary and secondary clusters associated with an Amazon DocumentDB global clusters. ',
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
            'Contains a user-supplied global cluster identifier. This identifier is the unique key that identifies a global cluster. ',
          ),
        ),
      ]),
      GlobalClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in CloudTrail log entries whenever the KMS customer master key (CMK) for the cluster is accessed. ',
          ),
        ),
      ]),
      GlobalClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the global cluster.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the current state of this global cluster.')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon DocumentDB database engine used by the global cluster. '),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default database name within the new global cluster.')),
      ]),
      StorageEncrypted: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('The storage encryption setting for the global cluster.')),
      ]),
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The deletion protection setting for the new global cluster.'),
        ),
      ]),
      GlobalClusterMembers: v.intersect([
        GlobalClusterMemberListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of cluster IDs for secondary clusters within the global cluster. Currently limited to one item. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('A data type representing an Amazon DocumentDB global cluster.'),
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

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      CertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique key that identifies a certificate.</p> <p>Example: <code>rds-ca-2019</code> </p>',
          ),
        ),
      ]),
      CertificateType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('<p>The type of the certificate.</p> <p>Example: <code>CA</code> </p>'),
        ),
      ]),
      Thumbprint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The thumbprint of the certificate.')),
      ]),
      ValidFrom: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The starting date-time from which the certificate is valid.</p> <p>Example: <code>2019-07-31T17:57:09Z</code> </p>',
          ),
        ),
      ]),
      ValidTill: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date-time after which the certificate is no longer valid.</p> <p>Example: <code>2024-07-31T17:57:09Z</code> </p>',
          ),
        ),
      ]),
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the certificate.</p> <p>Example: <code>arn:aws:rds:us-east-1::cert:rds-ca-2019</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A certificate authority (CA) certificate for an Amazon Web Services account.'),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateListSchema = v.array(v.intersect([CertificateSchema, v.any()]))

export type CertificateList = v.InferOutput<typeof CertificateListSchema>

export const CertificateMessageSchema = v.partial(
  v.object({
    Certificates: v.intersect([
      CertificateListSchema,
      v.pipe(
        v.any(),
        v.description('A list of certificates for this Amazon Web Services account.'),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided if the number of records retrieved is greater than <code>MaxRecords</code>. If this parameter is specified, the marker specifies the next record in the list. Including the value of <code>Marker</code> in the next call to <code>DescribeCertificates</code> results in the next page of certificates.',
        ),
      ),
    ]),
  }),
)

export type CertificateMessage = v.InferOutput<typeof CertificateMessageSchema>

export const FilterValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the filter. Filter names are case sensitive.')),
    ]),
    Values: v.intersect([
      FilterValueListSchema,
      v.pipe(
        v.any(),
        v.description('One or more filter values. Filter values are case sensitive.'),
      ),
    ]),
  }),
  v.description(
    '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const CertificateNotFoundFaultSchema = v.any()

export type CertificateNotFoundFault = v.InferOutput<typeof CertificateNotFoundFaultSchema>

export const DBClusterParameterGroupListSchema = v.array(
  v.intersect([DBClusterParameterGroupSchema, v.any()]),
)

export type DBClusterParameterGroupList = v.InferOutput<typeof DBClusterParameterGroupListSchema>

export const DBClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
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
      DBClusterParameterGroups: v.intersect([
        DBClusterParameterGroupListSchema,
        v.pipe(v.any(), v.description('A list of cluster parameter groups.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DBClusterParameterGroups</a>.'),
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
        v.pipe(v.any(), v.description('Specifies the engine-specific parameters type.')),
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
            ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
  v.description('Detailed information about an individual parameter.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ParametersListSchema = v.array(v.intersect([ParameterSchema, v.any()]))

export type ParametersList = v.InferOutput<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(
          v.any(),
          v.description('Provides a list of parameters for the cluster parameter group.'),
        ),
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
  ),
  v.description('Represents the output of <a>DBClusterParameterGroup</a>.'),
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
            '<p>The name of the manual cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual cluster snapshot.</p>',
          ),
        ),
      ]),
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The values for the manual cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If a value of <code>all</code> is in the list, then the manual cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the name and values of a manual cluster snapshot attribute.</p> <p>Manual cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual cluster snapshot.</p>',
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
          v.description('The identifier of the cluster snapshot that the attributes apply to.'),
        ),
      ]),
      DBClusterSnapshotAttributes: v.intersect([
        DBClusterSnapshotAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of attributes and values for the cluster snapshot.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Detailed information about the attributes that are associated with a cluster snapshot.',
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

export const DBClusterSnapshotMessageSchema = v.pipe(
  v.partial(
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
      DBClusterSnapshots: v.intersect([
        DBClusterSnapshotListSchema,
        v.pipe(v.any(), v.description('Provides a list of cluster snapshots.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeDBClusterSnapshots</a>.'),
)

export type DBClusterSnapshotMessage = v.InferOutput<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = v.array(v.intersect([DBClusterSchema, v.any()]))

export type DBClusterList = v.InferOutput<typeof DBClusterListSchema>

export const DBClusterMessageSchema = v.pipe(
  v.partial(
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
      DBClusters: v.intersect([
        DBClusterListSchema,
        v.pipe(v.any(), v.description('A list of clusters.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeDBClusters</a>.'),
)

export type DBClusterMessage = v.InferOutput<typeof DBClusterMessageSchema>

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
          v.description('The version of the database engine that an instance can be upgraded to.'),
        ),
      ]),
      AutoUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to <code>true</code>.',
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
    }),
  ),
  v.description('The version of the database engine that an instance can be upgraded to.'),
)

export type UpgradeTarget = v.InferOutput<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = v.array(v.intersect([UpgradeTargetSchema, v.any()]))

export type ValidUpgradeTargetList = v.InferOutput<typeof ValidUpgradeTargetListSchema>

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
          v.description('The name of the parameter group family for the database engine.'),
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
      ValidUpgradeTarget: v.intersect([
        ValidUpgradeTargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of engine versions that this database engine version can be upgraded to.',
          ),
        ),
      ]),
      ExportableLogTypes: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of logs that the database engine has available for export to Amazon CloudWatch Logs.',
          ),
        ),
      ]),
      SupportsLogExportsToCloudwatchLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the engine version supports exporting the log types specified by <code>ExportableLogTypes</code> to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Detailed information about an engine version. '),
)

export type DBEngineVersion = v.InferOutput<typeof DBEngineVersionSchema>

export const DBEngineVersionListSchema = v.array(v.intersect([DBEngineVersionSchema, v.any()]))

export type DBEngineVersionList = v.InferOutput<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = v.pipe(
  v.partial(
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
      DBEngineVersions: v.intersect([
        DBEngineVersionListSchema,
        v.pipe(v.any(), v.description('Detailed information about one or more engine versions.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeDBEngineVersions</a>.'),
)

export type DBEngineVersionMessage = v.InferOutput<typeof DBEngineVersionMessageSchema>

export const DBInstanceListSchema = v.array(v.intersect([DBInstanceSchema, v.any()]))

export type DBInstanceList = v.InferOutput<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = v.pipe(
  v.partial(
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
      DBInstances: v.intersect([
        DBInstanceListSchema,
        v.pipe(v.any(), v.description('Detailed information about one or more instances. ')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeDBInstances</a>.'),
)

export type DBInstanceMessage = v.InferOutput<typeof DBInstanceMessageSchema>

export const DBSubnetGroupsSchema = v.array(v.intersect([DBSubnetGroupSchema, v.any()]))

export type DBSubnetGroups = v.InferOutput<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = v.pipe(
  v.partial(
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
      DBSubnetGroups: v.intersect([
        DBSubnetGroupsSchema,
        v.pipe(v.any(), v.description('Detailed information about one or more subnet groups.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeDBSubnetGroups</a>.'),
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
            'The name of the cluster parameter group family to return the engine parameter information for.',
          ),
        ),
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
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(
          v.any(),
          v.description('The parameters of a particular cluster parameter group family.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeEngineDefaultClusterParameters</code> operation. ',
  ),
)

export type EngineDefaults = v.InferOutput<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = v.partial(
  v.object({ EngineDefaults: EngineDefaultsSchema }),
)

export type DescribeEngineDefaultClusterParametersResult = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const EventCategoriesMapSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source type that the returned categories belong to.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('The event categories for the specified source type.')),
      ]),
    }),
  ),
  v.description('An event source type, accompanied by one or more event category names.'),
)

export type EventCategoriesMap = v.InferOutput<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = v.array(
  v.intersect([EventCategoriesMapSchema, v.any()]),
)

export type EventCategoriesMapList = v.InferOutput<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      EventCategoriesMapList: v.intersect([
        EventCategoriesMapListSchema,
        v.pipe(v.any(), v.description('A list of event category maps.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeEventCategories</a>.'),
)

export type EventCategoriesMessage = v.InferOutput<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = v.array(v.intersect([EventSubscriptionSchema, v.any()]))

export type EventSubscriptionsList = v.InferOutput<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = v.pipe(
  v.partial(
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
      EventSubscriptionsList: v.intersect([
        EventSubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of event subscriptions.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeEventSubscriptions</a>.'),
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
  v.description('Detailed information about an event.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(v.intersect([EventSchema, v.any()]))

export type EventList = v.InferOutput<typeof EventListSchema>

export const EventsMessageSchema = v.pipe(
  v.partial(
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
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('Detailed information about one or more events. ')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>DescribeEvents</a>.'),
)

export type EventsMessage = v.InferOutput<typeof EventsMessageSchema>

export const GlobalClusterListSchema = v.array(v.intersect([GlobalClusterSchema, v.any()]))

export type GlobalClusterList = v.InferOutput<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
    GlobalClusters: v.intersect([GlobalClusterListSchema, v.pipe(v.any(), v.description('<p/>'))]),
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
        v.pipe(v.any(), v.description('The engine type of an instance.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine version of an instance.')),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance class for an instance.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The license model for an instance.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(v.any(), v.description('A list of Availability Zones for an instance.')),
      ]),
      Vpc: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether an instance is in a virtual private cloud (VPC).'),
        ),
      ]),
    }),
  ),
  v.description('The options that are available for an instance.'),
)

export type OrderableDBInstanceOption = v.InferOutput<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = v.array(
  v.intersect([OrderableDBInstanceOptionSchema, v.any()]),
)

export type OrderableDBInstanceOptionsList = v.InferOutput<
  typeof OrderableDBInstanceOptionsListSchema
>

export const OrderableDBInstanceOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      OrderableDBInstanceOptions: v.intersect([
        OrderableDBInstanceOptionsListSchema,
        v.pipe(
          v.any(),
          v.description('The options that are available for a particular orderable instance.'),
        ),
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
  ),
  v.description('Represents the output of <a>DescribeOrderableDBInstanceOptions</a>.'),
)

export type OrderableDBInstanceOptionsMessage = v.InferOutput<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = v.array(
  v.intersect([ResourcePendingMaintenanceActionsSchema, v.any()]),
)

export type PendingMaintenanceActions = v.InferOutput<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      PendingMaintenanceActions: v.intersect([
        PendingMaintenanceActionsSchema,
        v.pipe(v.any(), v.description('The maintenance actions to be applied.')),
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
  ),
  v.description('Represents the output of <a>DescribePendingMaintenanceActions</a>.'),
)

export type PendingMaintenanceActionsMessage = v.InferOutput<
  typeof PendingMaintenanceActionsMessageSchema
>

export const FailoverDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type FailoverDBClusterResult = v.InferOutput<typeof FailoverDBClusterResultSchema>

export const TagListSchema = v.array(v.intersect([TagSchema, v.any()]))

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagListMessageSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of one or more tags.')),
      ]),
    }),
  ),
  v.description('Represents the output of <a>ListTagsForResource</a>.'),
)

export type TagListMessage = v.InferOutput<typeof TagListMessageSchema>

export const ModifyDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type ModifyDBClusterResult = v.InferOutput<typeof ModifyDBClusterResultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = v.any()

export type InvalidDBSecurityGroupStateFault = v.InferOutput<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const DBClusterParameterGroupNameMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the name of a cluster parameter group.'),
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

export const RebootDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type RebootDBInstanceResult = v.InferOutput<typeof RebootDBInstanceResultSchema>

export const RemoveFromGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type RemoveFromGlobalClusterResult = v.InferOutput<
  typeof RemoveFromGlobalClusterResultSchema
>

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

export const AddSourceIdentifierToSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon DocumentDB event notification subscription that you want to add a source identifier to.',
        ),
      ),
    ]),
    SourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the event source to be added:</p> <ul> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>AddSourceIdentifierToSubscription</a>. '),
)

export type AddSourceIdentifierToSubscriptionMessage = v.InferOutput<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource Name .',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Amazon DocumentDB resource.')),
    ]),
  }),
  v.description('Represents the input to <a>AddTagsToResource</a>. '),
)

export type AddTagsToResourceMessage = v.InferOutput<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = v.pipe(
  v.object({
    ResourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.',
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
          "<p>A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource. </p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>ApplyPendingMaintenanceAction</a>. '),
)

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
    '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
  ),
)

export type CloudwatchLogsExportConfiguration = v.InferOutput<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    SourceDBClusterParameterGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid cluster parameter group.</p> </li> <li> <p>If the source cluster parameter group is in the same Amazon Web Services Region as the copy, specify a valid parameter group identifier; for example, <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source parameter group is in a different Amazon Web Services Region than the copy, specify a valid cluster parameter group ARN; for example, <code>arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    TargetDBClusterParameterGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the copied cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
        ),
      ),
    ]),
    TargetDBClusterParameterGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description for the copied cluster parameter group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags that are to be assigned to the parameter group.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CopyDBClusterParameterGroup</a>. '),
)

export type CopyDBClusterParameterGroupMessage = v.InferOutput<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    SourceDBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster snapshot to copy. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the <i>available</i> state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid cluster snapshot ARN.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        ),
      ),
    ]),
    TargetDBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the new cluster snapshot to create from the source cluster snapshot. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. </p> <p>If you copy an encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the cluster snapshot is encrypted with the same KMS key as the source cluster snapshot.</p> <p>If you copy an encrypted cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted cluster snapshot to another Amazon Web Services Region, set <code>KmsKeyId</code> to the KMS key ID that you want to use to encrypt the copy of the cluster snapshot in the destination Region. KMS encryption keys are specific to the Amazon Web Services Region that they are created in, and you can't use encryption keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
          ),
        ),
      ]),
    ),
    PreSignedUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The URL that contains a Signature Version 4 signed request for the<code>CopyDBClusterSnapshot</code> API action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You must use the <code>PreSignedUrl</code> parameter when copying a cluster snapshot from another Amazon Web Services Region.</p> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a pre-signed URL that is a valid request for the operation that can be executed in the source Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API action that can be executed in the source Amazon Web Services Region that contains the cluster snapshot to be copied. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>SourceRegion</code> - The ID of the region that contains the snapshot to be copied.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The identifier for the the encrypted cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted cluster snapshot from the us-east-1 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks something like the following: <code>arn:aws:rds:us-east-1:12345678012:sample-cluster:sample-cluster-snapshot</code>.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new cluster snapshot to be created. This parameter isn't case sensitive.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    CopyTags: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise <code>false</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the cluster snapshot.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CopyDBClusterSnapshot</a>. '),
)

export type CopyDBClusterSnapshotMessage = v.InferOutput<typeof CopyDBClusterSnapshotMessageSchema>

export const VpcSecurityGroupIdListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type VpcSecurityGroupIdList = v.InferOutput<typeof VpcSecurityGroupIdListSchema>

export const CreateDBClusterMessageSchema = v.pipe(
  v.object({
    AvailabilityZones: v.optional(
      v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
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
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
        ),
      ),
    ]),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cluster parameter group to associate with this cluster.'),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of EC2 VPC security groups to associate with this cluster. '),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A subnet group to associate with this cluster.</p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the database engine to be used for this cluster.</p> <p>Valid values: <code>docdb</code> </p>',
        ),
      ),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the database engine to use. The <code>--engine-version</code> will default to the latest major engine version. For production workloads, we recommend explicitly declaring this parameter with the intended major engine version.',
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
            'The port number on which the instances in the cluster accept connections.',
          ),
        ),
      ]),
    ),
    MasterUsername: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the master user for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 63 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot be a reserved word for the chosen database engine. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUserPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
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
            '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window. </p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the cluster.')),
      ]),
    ),
    StorageEncrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('Specifies whether the cluster is encrypted.')),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web Services account that owns the KMS encryption key that is used to encrypt the new cluster, you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>: </p> <ul> <li> <p>If the <code>StorageEncrypted</code> parameter is <code>true</code>, Amazon DocumentDB uses your default encryption key. </p> </li> </ul> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Regions.</p>',
          ),
        ),
      ]),
    ),
    PreSignedUrl: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Not currently supported. '))]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/event-auditing.html"> Auditing Amazon DocumentDB Events</a> and <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/profiling.html"> Profiling Amazon DocumentDB Operations</a>. ',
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
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          ),
        ),
      ]),
    ),
    GlobalClusterIdentifier: v.optional(
      v.intersect([
        GlobalClusterIdentifierSchema,
        v.pipe(v.any(), v.description('The cluster identifier of the new global cluster.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CreateDBCluster</a>. '),
)

export type CreateDBClusterMessage = v.InferOutput<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        ),
      ),
    ]),
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster parameter group family name.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the cluster parameter group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the cluster parameter group.')),
      ]),
    ),
  }),
  v.description('Represents the input of <a>CreateDBClusterParameterGroup</a>.'),
)

export type CreateDBClusterParameterGroupMessage = v.InferOutput<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        ),
      ),
    ]),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the cluster snapshot.')),
      ]),
    ),
  }),
  v.description('Represents the input of <a>CreateDBClusterSnapshot</a>.'),
)

export type CreateDBClusterSnapshotMessage = v.InferOutput<
  typeof CreateDBClusterSnapshotMessageSchema
>

export const CreateDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        ),
      ),
    ]),
    DBInstanceClass: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compute and memory capacity of the instance; for example, <code>db.r5.large</code>. ',
        ),
      ),
    ]),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the database engine to be used for this instance.</p> <p>Valid value: <code>docdb</code> </p>',
        ),
      ),
    ]),
    AvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon EC2 Availability Zone that the instance is created in. </p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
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
            '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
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
            '<p>This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.</p> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to be assigned to the instance. You can assign up to 10 tags to an instance.',
          ),
        ),
      ]),
    ),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the cluster that the instance will belong to.'),
      ),
    ]),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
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
            '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CreateDBInstance</a>.'),
)

export type CreateDBInstanceMessage = v.InferOutput<typeof CreateDBInstanceMessageSchema>

export const SubnetIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SubnetIdentifierList = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        ),
      ),
    ]),
    DBSubnetGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the subnet group.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('The Amazon EC2 subnet IDs for the subnet group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the subnet group.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CreateDBSubnetGroup</a>.'),
)

export type CreateDBSubnetGroupMessage = v.InferOutput<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the subscription.</p> <p>Constraints: The name must be fewer than 255 characters.</p>',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. Amazon SNS creates the ARN when you create a topic and subscribe to it.',
        ),
      ),
    ]),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, you would set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-cluster</code>, <code>db-parameter-group</code>, <code>db-security-group</code>, <code>db-cluster-snapshot</code> </p>',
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
            ' A list of event categories for a <code>SourceType</code> that you want to subscribe to. ',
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
            "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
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
            ' A Boolean value; set to <code>true</code> to activate the subscription, set to <code>false</code> to create the subscription but not active it. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the event subscription.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CreateEventSubscription</a>.'),
)

export type CreateEventSubscriptionMessage = v.InferOutput<
  typeof CreateEventSubscriptionMessageSchema
>

export const CreateGlobalClusterMessageSchema = v.pipe(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(v.any(), v.description('The cluster identifier of the new global cluster.')),
    ]),
    SourceDBClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This parameter is optional.',
          ),
        ),
      ]),
    ),
    Engine: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database engine to be used for this cluster.'),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine version of the global cluster.')),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The deletion protection setting for the new global cluster. The global cluster can't be deleted when deletion protection is enabled. ",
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
            'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon DocumentDB will not create a database in the global cluster you are creating.',
          ),
        ),
      ]),
    ),
    StorageEncrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The storage encryption setting for the new global cluster. '),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>CreateGlobalCluster</a>.'),
)

export type CreateGlobalClusterMessage = v.InferOutput<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
        ),
      ),
    ]),
    SkipFinalSnapshot: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Determines whether a final cluster snapshot is created before the cluster is deleted. If <code>true</code> is specified, no cluster snapshot is created. If <code>false</code> is specified, a cluster snapshot is created before the DB cluster is deleted. </p> <note> <p>If <code>SkipFinalSnapshot</code> is <code>false</code>, you must specify a <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>Default: <code>false</code> </p>',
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
            '<p> The cluster snapshot identifier of the new cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>. </p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to <code>true</code> results in an error. </p> </note> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>DeleteDBCluster</a>.'),
)

export type DeleteDBClusterMessage = v.InferOutput<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>You can't delete a default cluster parameter group.</p> </li> <li> <p>Cannot be associated with any clusters.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DeleteDBClusterParameterGroup</a>.'),
)

export type DeleteDBClusterParameterGroupMessage = v.InferOutput<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing cluster snapshot in the <code>available</code> state.</p>',
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DeleteDBClusterSnapshot</a>.'),
)

export type DeleteDBClusterSnapshotMessage = v.InferOutput<
  typeof DeleteDBClusterSnapshotMessageSchema
>

export const DeleteDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The instance identifier for the instance to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing instance.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DeleteDBInstance</a>.'),
)

export type DeleteDBInstanceMessage = v.InferOutput<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DeleteDBSubnetGroup</a>.'),
)

export type DeleteDBSubnetGroupMessage = v.InferOutput<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon DocumentDB event notification subscription that you want to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DeleteEventSubscription</a>.'),
)

export type DeleteEventSubscriptionMessage = v.InferOutput<
  typeof DeleteEventSubscriptionMessageSchema
>

export const DeleteGlobalClusterMessageSchema = v.pipe(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(v.any(), v.description('The cluster identifier of the global cluster being deleted.')),
    ]),
  }),
  v.description('Represents the input to <a>DeleteGlobalCluster</a>.'),
)

export type DeleteGlobalClusterMessage = v.InferOutput<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = v.array(v.intersect([FilterSchema, v.any()]))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = v.partial(
  v.object({
    CertificateIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user-supplied certificate identifier. If this parameter is specified, information for only the specified certificate is returned. If this parameter is omitted, a list of up to <code>MaxRecords</code> certificates is returned. This parameter is not case sensitive.</p> <p>Constraints</p> <ul> <li> <p>Must match an existing <code>CertificateIdentifier</code>.</p> </li> </ul>',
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
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Minimum: 20</p> </li> <li> <p>Maximum: 100</p> </li> </ul>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeCertificatesMessage = v.InferOutput<typeof DescribeCertificatesMessageSchema>

export const DescribeDBClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a specific cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeDBClusterParameterGroups</a>.'),
)

export type DescribeDBClusterParameterGroupsMessage = v.InferOutput<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    Source: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>. ',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>DescribeDBClusterParameters</a>.'),
)

export type DescribeDBClusterParametersMessage = v.InferOutput<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the cluster snapshot to describe the attributes for.'),
      ),
    ]),
  }),
  v.description('Represents the input to <a>DescribeDBClusterSnapshotAttributes</a>.'),
)

export type DescribeDBClusterSnapshotAttributesMessage = v.InferOutput<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be used with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case sensitive. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
          ),
        ),
      ]),
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A specific cluster snapshot identifier to describe. This parameter can't be used with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBClusterSnapshot</code>.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
          ),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all cluster snapshots that you have manually created for your Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual cluster snapshots that have been shared to your Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual cluster snapshots are returned. You can include shared cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public cluster snapshots with these results by setting the<code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
      IncludeShared: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to include shared manual cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore, and otherwise <code>false</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludePublic: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to include manual cluster snapshots that are public and can be copied or restored by any Amazon Web Services account, and otherwise <code>false</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input to <a>DescribeDBClusterSnapshots</a>.'),
)

export type DescribeDBClusterSnapshotsMessage = v.InferOutput<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user-provided cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only includes information about the clusters identified by these ARNs.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeDBClusters</a>.'),
)

export type DescribeDBClustersMessage = v.InferOutput<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = v.pipe(
  v.partial(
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
            '<p>The database engine version to return.</p> <p>Example: <code>3.6.0</code> </p>',
          ),
        ),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a specific parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBParameterGroupFamily</code>.</p> </li> </ul>',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
            'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version. ',
          ),
        ),
      ]),
      ListSupportedTimezones: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input to <a>DescribeDBEngineVersions</a>.'),
)

export type DescribeDBEngineVersionsMessage = v.InferOutput<
  typeof DescribeDBEngineVersionsMessageSchema
>

export const DescribeDBInstancesMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user-provided instance identifier. If this parameter is specified, information from only the specific instance is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only the information about the instances that are associated with the clusters that are identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only the information about the instances that are identified by these ARNs.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeDBInstances</a>.'),
)

export type DescribeDBInstancesMessage = v.InferOutput<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the subnet group to return details for.')),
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeDBSubnetGroups</a>.'),
)

export type DescribeDBSubnetGroupsMessage = v.InferOutput<
  typeof DescribeDBSubnetGroupsMessageSchema
>

export const DescribeEngineDefaultClusterParametersMessageSchema = v.pipe(
  v.object({
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the cluster parameter group family to return the engine parameter information for.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>DescribeEngineDefaultClusterParameters</a>.'),
)

export type DescribeEngineDefaultClusterParametersMessage = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of source that is generating the events.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('This parameter is not currently supported.')),
      ]),
    }),
  ),
  v.description('Represents the input to <a>DescribeEventCategories</a>.'),
)

export type DescribeEventCategoriesMessage = v.InferOutput<
  typeof DescribeEventCategoriesMessageSchema
>

export const DescribeEventSubscriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon DocumentDB event notification subscription that you want to describe.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeEventSubscriptions</a>.'),
)

export type DescribeEventSubscriptionsMessage = v.InferOutput<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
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
            '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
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
            'A list of event categories that trigger notifications for an event notification subscription.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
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
  ),
  v.description('Represents the input to <a>DescribeEvents</a>.'),
)

export type DescribeEventsMessage = v.InferOutput<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "The user-supplied cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case-sensitive.",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more global DB clusters to describe.</p> <p>Supported filters: <code>db-cluster-id</code> accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list will only include information about the clusters identified by these ARNs.</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeGlobalClustersMessage = v.InferOutput<
  typeof DescribeGlobalClustersMessageSchema
>

export const DescribeOrderableDBInstanceOptionsMessageSchema = v.pipe(
  v.object({
    Engine: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the engine to retrieve instance options for.')),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version filter value. Specify this parameter to show only the available offerings that match the specified engine version.',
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
            'The instance class filter value. Specify this parameter to show only the available offerings that match the specified instance class.',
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
            'The license model filter value. Specify this parameter to show only the available offerings that match the specified license model.',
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
            'The virtual private cloud (VPC) filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>DescribeOrderableDBInstanceOptions</a>.'),
)

export type DescribeOrderableDBInstanceOptionsMessage = v.InferOutput<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = v.pipe(
  v.partial(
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
            '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only pending maintenance actions for the clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
          ),
        ),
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
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input to <a>DescribePendingMaintenanceActions</a>.'),
)

export type DescribePendingMaintenanceActionsMessage = v.InferOutput<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const FailoverDBClusterMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A cluster identifier to force a failover for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      TargetDBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Amazon DocumentDB replica in the cluster. For example, <code>mydbcluster-replica1</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input to <a>FailoverDBCluster</a>.'),
)

export type FailoverDBClusterMessage = v.InferOutput<typeof FailoverDBClusterMessageSchema>

export const KeyListSchema = v.array(StringSchema)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('This parameter is not currently supported.')),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ListTagsForResource</a>.'),
)

export type ListTagsForResourceMessage = v.InferOutput<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The cluster identifier for the cluster that is being modified. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    NewDBClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new cluster identifier for the cluster when renaming a cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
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
            '<p>A value that specifies whether the changes in this request and any pending changes are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster. If this parameter is set to <code>false</code>, changes to the cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter affects only the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values. If you set this parameter value to <code>false</code>, the changes to the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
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
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cluster parameter group to use for the cluster.'),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of virtual private cloud (VPC) security groups that the cluster will belong to.',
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
            '<p>The port number on which the cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The same port as the original cluster.</p>',
          ),
        ),
      ]),
    ),
    MasterUserPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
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
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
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
            'The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster. The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs.',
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
            'The version number of the database engine to which you want to upgrade. Modifying engine version is not supported on Amazon DocumentDB.',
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
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ModifyDBCluster</a>.'),
)

export type ModifyDBClusterMessage = v.InferOutput<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster parameter group to modify.')),
    ]),
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description('A list of parameters in the cluster parameter group to modify.'),
      ),
    ]),
  }),
  v.description('Represents the input to <a>ModifyDBClusterParameterGroup</a>.'),
)

export type ModifyDBClusterParameterGroupMessage = v.InferOutput<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the cluster snapshot to modify the attributes for.'),
      ),
    ]),
    AttributeName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this value to <code>restore</code>.</p>',
        ),
      ),
    ]),
    ValuesToAdd: v.optional(
      v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account IDs. To make the manual cluster snapshot restorable by any Amazon Web Services account, set it to <code>all</code>. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want to be available to all Amazon Web Services accounts.</p>",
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
            '<p>A list of cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account identifiers. To remove authorization for any Amazon Web Services account to copy or restore the cluster snapshot, set it to <code>all</code> . If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual cluster snapshot.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ModifyDBClusterSnapshotAttribute</a>.'),
)

export type ModifyDBClusterSnapshotAttributeMessage = v.InferOutput<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    DBInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new compute and memory capacity of the instance; for example, <code>db.r5.large</code>. Not all instance classes are available in all Amazon Web Services Regions. </p> <p>If you modify the instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request. </p> <p>Default: Uses existing setting.</p>',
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
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the instance. </p> <p> If this parameter is set to <code>false</code>, changes to the instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next reboot.</p> <p>Default: <code>false</code> </p>',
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
            "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, changing this parameter causes a reboot of the instance. If you are moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Must be at least 30 minutes.</p>",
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
            'This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
          ),
        ),
      ]),
    ),
    NewDBInstanceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The new instance identifier for the instance when renaming an instance. When you change the instance identifier, an instance reboot occurs immediately if you set <code>Apply Immediately</code> to <code>true</code>. It occurs during the next maintenance window if you set <code>Apply Immediately</code> to <code>false</code>. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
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
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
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
            '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ModifyDBInstance</a>.'),
)

export type ModifyDBInstanceMessage = v.InferOutput<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name for the subnet group. This value is stored as a lowercase string. You can't modify the default subnet group. </p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
        ),
      ),
    ]),
    DBSubnetGroupDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description for the subnet group.')),
      ]),
    ),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('The Amazon EC2 subnet IDs for the subnet group.')),
    ]),
  }),
  v.description('Represents the input to <a>ModifyDBSubnetGroup</a>.'),
)

export type ModifyDBSubnetGroupMessage = v.InferOutput<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Amazon DocumentDB event notification subscription.'),
      ),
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
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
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
            ' A list of event categories for a <code>SourceType</code> that you want to subscribe to.',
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
            ' A Boolean value; set to <code>true</code> to activate the subscription. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ModifyEventSubscription</a>.'),
)

export type ModifyEventSubscriptionMessage = v.InferOutput<
  typeof ModifyEventSubscriptionMessageSchema
>

export const ModifyGlobalClusterMessageSchema = v.pipe(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the global cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    NewGlobalClusterIdentifier: v.optional(
      v.intersect([
        GlobalClusterIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The new identifier for a global cluster when you modify a global cluster. This value is stored as a lowercase string.</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> <p>The first character must be a letter</p> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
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
            "Indicates if the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled. ",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ModifyGlobalCluster</a>.'),
)

export type ModifyGlobalClusterMessage = v.InferOutput<typeof ModifyGlobalClusterMessageSchema>

export const RebootDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    ForceFailover: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> When <code>true</code>, the reboot is conducted through a Multi-AZ failover. </p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for Multi-AZ.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>RebootDBInstance</a>.'),
)

export type RebootDBInstanceMessage = v.InferOutput<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = v.pipe(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      GlobalClusterIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cluster identifier to detach from the Amazon DocumentDB global cluster. ',
        ),
      ),
    ]),
    DbClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon DocumentDB global cluster. ',
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>RemoveFromGlobalCluster</a>.'),
)

export type RemoveFromGlobalClusterMessage = v.InferOutput<
  typeof RemoveFromGlobalClusterMessageSchema
>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon DocumentDB event notification subscription that you want to remove a source identifier from.',
        ),
      ),
    ]),
    SourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The source identifier to be removed from the subscription, such as the instance identifier for an instance, or the name of a security group. ',
        ),
      ),
    ]),
  }),
  v.description('Represents the input to <a>RemoveSourceIdentifierFromSubscription</a>.'),
)

export type RemoveSourceIdentifierFromSubscriptionMessage = v.InferOutput<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      KeyListSchema,
      v.pipe(v.any(), v.description('The tag key (name) of the tag to be removed.')),
    ]),
  }),
  v.description('Represents the input to <a>RemoveTagsFromResource</a>.'),
)

export type RemoveTagsFromResourceMessage = v.InferOutput<
  typeof RemoveTagsFromResourceMessageSchema
>

export const ResetDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster parameter group to reset.')),
    ]),
    ResetAllParameters: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that is set to <code>true</code> to reset all parameters in the cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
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
            "A list of parameter names in the cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>ResetDBClusterParameterGroup</a>.'),
)

export type ResetDBClusterParameterGroupMessage = v.InferOutput<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const RestoreDBClusterFromSnapshotMessageSchema = v.pipe(
  v.object({
    AvailabilityZones: v.optional(
      v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster can be created in.',
          ),
        ),
      ]),
    ),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        ),
      ),
    ]),
    SnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the snapshot or cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only the ARN to specify a snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing snapshot.</p> </li> </ul>',
        ),
      ),
    ]),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine to use for the new cluster.</p> <p>Default: The same as source.</p> <p>Constraint: Must be compatible with the engine of the source.</p>',
        ),
      ),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the database engine to use for the new cluster.'),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>.</p> <p>Default: The same port as the original cluster.</p>',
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
            '<p>The name of the subnet group to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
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
            'A list of virtual private cloud (VPC) security groups that the new cluster will belong to.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the restored cluster.')),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the snapshot or cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the snapshot or the cluster snapshot.</p> </li> <li> <p>If the snapshot or the cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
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
            'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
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
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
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
            '<p>The name of the DB cluster parameter group to associate with this DB cluster.</p> <p> <i>Type:</i> String.       <i>Required:</i> No.</p> <p>If this argument is omitted, the default DB cluster parameter group is used. If supplied, must match the name of an existing default DB cluster parameter group. The string must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a letter, and it cannot end with a hyphen or contain two consecutive hyphens.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>RestoreDBClusterFromSnapshot</a>.'),
)

export type RestoreDBClusterFromSnapshotMessage = v.InferOutput<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the new cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        ),
      ),
    ]),
    RestoreType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>Constraints: You can't specify <code>copy-on-write</code> if the engine version of the source DB cluster is earlier than 1.11.</p> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
          ),
        ),
      ]),
    ),
    SourceDBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the source cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    RestoreToTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time to restore the cluster to.</p> <p>Valid values: A time in Universal Coordinated Time (UTC) format.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the instance.</p> </li> <li> <p>Must be specified if the <code>UseLatestRestorableTime</code> parameter is not provided.</p> </li> <li> <p>Cannot be specified if the <code>UseLatestRestorableTime</code> parameter is <code>true</code>.</p> </li> <li> <p>Cannot be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code>.</p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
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
            '<p>A value that is set to <code>true</code> to restore the cluster to the latest restorable backup time, and <code>false</code> otherwise. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>RestoreToTime</code> parameter is provided.</p>',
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
            '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The default port for the engine.</p>',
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
            '<p>The subnet group name to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of VPC security groups that the new cluster belongs to.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the restored cluster.')),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new cluster and encrypt the new cluster with an KMS key that is different from the KMS key used to encrypt the source cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the cluster is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the source cluster.</p> </li> <li> <p>If the cluster is not encrypted, then the restored cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a cluster that is not encrypted, then the restore request is rejected.</p>',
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
            'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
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
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input to <a>RestoreDBClusterToPointInTime</a>.'),
)

export type RestoreDBClusterToPointInTimeMessage = v.InferOutput<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const StartDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the cluster to restart. Example: <code>docdb-2019-05-28-15-24-52</code> ',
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
        'The identifier of the cluster to stop. Example: <code>docdb-2019-05-28-15-24-52</code> ',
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
    PreferredBackupWindow: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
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
    DBInstanceIdentifier: v.string(),
    DBInstanceClass: v.string(),
    Engine: v.string(),
    AvailabilityZone: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
    AutoMinorVersionUpgrade: v.optional(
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
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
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
    EnablePerformanceInsights: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PerformanceInsightsKMSKeyId: v.optional(v.string()),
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
    DatabaseName: v.optional(v.string()),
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

export const getActionDescribeCertificatesHandler = defineHandler({
  query: v.object({
    CertificateIdentifier: v.optional(v.string()),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
    Action: v.literal('DescribeCertificates'),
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

export const postActionDescribeCertificatesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeCertificates'),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
                  v.pipe(
                    v.any(),
                    v.description('The name of the filter. Filter names are case sensitive.'),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('One or more filter values. Filter values are case sensitive.'),
                  ),
                ]),
              }),
              v.description(
                '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              ),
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
    PreferredBackupWindow: v.optional(v.string()),
    PreferredMaintenanceWindow: v.optional(v.string()),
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
          '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
        ),
      ),
    ),
    EngineVersion: v.optional(v.string()),
    DeletionProtection: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                  v.pipe(v.any(), v.description('Specifies the engine-specific parameters type.')),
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
                      ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
            v.description('Detailed information about an individual parameter.'),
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
    DBInstanceClass: v.optional(v.string()),
    ApplyImmediately: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PreferredMaintenanceWindow: v.optional(v.string()),
    AutoMinorVersionUpgrade: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    NewDBInstanceIdentifier: v.optional(v.string()),
    CACertificateIdentifier: v.optional(v.string()),
    CopyTagsToSnapshot: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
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
    EnablePerformanceInsights: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PerformanceInsightsKMSKeyId: v.optional(v.string()),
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
                      v.description('Specifies the engine-specific parameters type.'),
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
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
              v.description('Detailed information about an individual parameter.'),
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
    DBClusterParameterGroupName: v.optional(v.string()),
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
