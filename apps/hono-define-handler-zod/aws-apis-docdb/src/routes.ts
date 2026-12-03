import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const SourceIdsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SourceIdsList = z.infer<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = z.array(z.intersection(StringSchema, z.any()))

export type EventCategoriesList = z.infer<typeof EventCategoriesListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const EventSubscriptionSchema = z
  .object({
    CustomerAwsId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services customer account that is associated with the Amazon DocumentDB event notification subscription.',
          }),
      )
      .exactOptional(),
    CustSubscriptionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon DocumentDB event notification subscription ID.' }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The topic ARN of the Amazon DocumentDB event notification subscription.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Amazon DocumentDB event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: <code>creating</code>, <code>modifying</code>, <code>deleting</code>, <code>active</code>, <code>no-permission</code>, <code>topic-not-exist</code> </p> <p>The <code>no-permission</code> status indicates that Amazon DocumentDB no longer has permission to post to the SNS topic. The <code>topic-not-exist</code> status indicates that the topic was deleted after the subscription was created.</p>',
          }),
      )
      .exactOptional(),
    SubscriptionCreationTime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the Amazon DocumentDB event notification subscription was created.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The source type for the Amazon DocumentDB event notification subscription.',
          }),
      )
      .exactOptional(),
    SourceIdsList: z
      .intersection(
        SourceIdsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of source IDs for the Amazon DocumentDB event notification subscription.',
          }),
      )
      .exactOptional(),
    EventCategoriesList: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of event categories for the Amazon DocumentDB event notification subscription.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the subscription is enabled. A value of <code>true</code> indicates that the subscription is enabled.',
          }),
      )
      .exactOptional(),
    EventSubscriptionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the event subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an event to which you have subscribed.' })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

export const AddSourceIdentifierToSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type AddSourceIdentifierToSubscriptionResult = z.infer<
  typeof AddSourceIdentifierToSubscriptionResultSchema
>

export const SubscriptionNotFoundFaultSchema = z.any()

export type SubscriptionNotFoundFault = z.infer<typeof SubscriptionNotFoundFaultSchema>

export const SourceNotFoundFaultSchema = z.any()

export type SourceNotFoundFault = z.infer<typeof SourceNotFoundFaultSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata assigned to an Amazon DocumentDB resource consisting of a key-value pair.',
  })

export type Tag = z.infer<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = z.any()

export type DBInstanceNotFoundFault = z.infer<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = z.any()

export type DBSnapshotNotFoundFault = z.infer<typeof DBSnapshotNotFoundFaultSchema>

export const DBClusterNotFoundFaultSchema = z.any()

export type DBClusterNotFoundFault = z.infer<typeof DBClusterNotFoundFaultSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const PendingMaintenanceActionSchema = z
  .object({
    Action: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of pending maintenance action that is available for the resource.',
          }),
      )
      .exactOptional(),
    AutoAppliedAfterDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
          }),
      )
      .exactOptional(),
    ForcedApplyDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the maintenance action is automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
          }),
      )
      .exactOptional(),
    OptInStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the type of opt-in request that has been received for the resource.',
          }),
      )
      .exactOptional(),
    CurrentApplyDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The effective date when the pending maintenance action is applied to the resource.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A description providing more detail about the maintenance action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a pending maintenance action for a resource.' })

export type PendingMaintenanceAction = z.infer<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = z.array(
  z.intersection(PendingMaintenanceActionSchema, z.any()),
)

export type PendingMaintenanceActionDetails = z.infer<typeof PendingMaintenanceActionDetailsSchema>

export const ResourcePendingMaintenanceActionsSchema = z
  .object({
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that has pending maintenance actions.',
          }),
      )
      .exactOptional(),
    PendingMaintenanceActionDetails: z
      .intersection(
        PendingMaintenanceActionDetailsSchema,
        z
          .any()
          .meta({
            description:
              'A list that provides details about the pending maintenance actions for the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>ApplyPendingMaintenanceAction</a>. ' })

export type ResourcePendingMaintenanceActions = z.infer<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResultSchema = z.object({
  ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema.exactOptional(),
})

export type ApplyPendingMaintenanceActionResult = z.infer<
  typeof ApplyPendingMaintenanceActionResultSchema
>

export const ResourceNotFoundFaultSchema = z.any()

export type ResourceNotFoundFault = z.infer<typeof ResourceNotFoundFaultSchema>

export const InvalidDBClusterStateFaultSchema = z.any()

export type InvalidDBClusterStateFault = z.infer<typeof InvalidDBClusterStateFaultSchema>

export const InvalidDBInstanceStateFaultSchema = z.any()

export type InvalidDBInstanceStateFault = z.infer<typeof InvalidDBInstanceStateFaultSchema>

export const DBClusterParameterGroupSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the name of the cluster parameter group.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the name of the parameter group family that this cluster parameter group is compatible with.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the customer-specified description for this cluster parameter group.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the cluster parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about a cluster parameter group. ' })

export type DBClusterParameterGroup = z.infer<typeof DBClusterParameterGroupSchema>

export const CopyDBClusterParameterGroupResultSchema = z.object({
  DBClusterParameterGroup: DBClusterParameterGroupSchema.exactOptional(),
})

export type CopyDBClusterParameterGroupResult = z.infer<
  typeof CopyDBClusterParameterGroupResultSchema
>

export const DBParameterGroupNotFoundFaultSchema = z.any()

export type DBParameterGroupNotFoundFault = z.infer<typeof DBParameterGroupNotFoundFaultSchema>

export const DBParameterGroupQuotaExceededFaultSchema = z.any()

export type DBParameterGroupQuotaExceededFault = z.infer<
  typeof DBParameterGroupQuotaExceededFaultSchema
>

export const DBParameterGroupAlreadyExistsFaultSchema = z.any()

export type DBParameterGroupAlreadyExistsFault = z.infer<
  typeof DBParameterGroupAlreadyExistsFaultSchema
>

export const AvailabilityZonesSchema = z.array(z.intersection(StringSchema, z.any()))

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DBClusterSnapshotSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'Provides the list of Amazon EC2 Availability Zones that instances in the cluster snapshot can be restored in.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the identifier for the cluster snapshot.' }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the cluster identifier of the cluster that this cluster snapshot was created from.',
          }),
      )
      .exactOptional(),
    SnapshotCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Provides the time when the snapshot was taken, in UTC.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the database engine.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the status of this cluster snapshot.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the port that the cluster was listening on at the time of the snapshot.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the virtual private cloud (VPC) ID that is associated with the cluster snapshot.',
          }),
      )
      .exactOptional(),
    ClusterCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the master user name for the cluster snapshot.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the version of the database engine for this cluster snapshot.',
          }),
      )
      .exactOptional(),
    SnapshotType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the type of the cluster snapshot.' }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the percentage of the estimated data that has been transferred.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the cluster snapshot is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster snapshot.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the cluster snapshot.' }),
      )
      .exactOptional(),
    SourceDBClusterSnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the cluster snapshot was copied from a source cluster snapshot, the ARN for the source cluster snapshot; otherwise, a null value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about a cluster snapshot. ' })

export type DBClusterSnapshot = z.infer<typeof DBClusterSnapshotSchema>

export const CopyDBClusterSnapshotResultSchema = z.object({
  DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional(),
})

export type CopyDBClusterSnapshotResult = z.infer<typeof CopyDBClusterSnapshotResultSchema>

export const DBClusterSnapshotAlreadyExistsFaultSchema = z.any()

export type DBClusterSnapshotAlreadyExistsFault = z.infer<
  typeof DBClusterSnapshotAlreadyExistsFaultSchema
>

export const DBClusterSnapshotNotFoundFaultSchema = z.any()

export type DBClusterSnapshotNotFoundFault = z.infer<typeof DBClusterSnapshotNotFoundFaultSchema>

export const InvalidDBClusterSnapshotStateFaultSchema = z.any()

export type InvalidDBClusterSnapshotStateFault = z.infer<
  typeof InvalidDBClusterSnapshotStateFaultSchema
>

export const SnapshotQuotaExceededFaultSchema = z.any()

export type SnapshotQuotaExceededFault = z.infer<typeof SnapshotQuotaExceededFaultSchema>

export const KMSKeyNotAccessibleFaultSchema = z.any()

export type KMSKeyNotAccessibleFault = z.infer<typeof KMSKeyNotAccessibleFaultSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const ReadReplicaIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ReadReplicaIdentifierList = z.infer<typeof ReadReplicaIdentifierListSchema>

export const DBClusterMemberSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the instance identifier for this member of the cluster.',
          }),
      )
      .exactOptional(),
    IsClusterWriter: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that is <code>true</code> if the cluster member is the primary instance for the cluster and <code>false</code> otherwise.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroupStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the status of the cluster parameter group for this member of the DB cluster.',
          }),
      )
      .exactOptional(),
    PromotionTier: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an instance that is part of a cluster.' })

export type DBClusterMember = z.infer<typeof DBClusterMemberSchema>

export const DBClusterMemberListSchema = z.array(z.intersection(DBClusterMemberSchema, z.any()))

export type DBClusterMemberList = z.infer<typeof DBClusterMemberListSchema>

export const VpcSecurityGroupMembershipSchema = z
  .object({
    VpcSecurityGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the VPC security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the VPC security group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used as a response element for queries on virtual private cloud (VPC) security group membership.',
  })

export type VpcSecurityGroupMembership = z.infer<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = z.array(
  z.intersection(VpcSecurityGroupMembershipSchema, z.any()),
)

export type VpcSecurityGroupMembershipList = z.infer<typeof VpcSecurityGroupMembershipListSchema>

export const DBClusterRoleSchema = z
  .object({
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAMrole that is associated with the DB cluster.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the state of association between the IAMrole and the cluster. The <code>Status</code> property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The IAMrole ARN is associated with the cluster and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - The IAMrole ARN is being associated with the cluster.</p> </li> <li> <p> <code>INVALID</code> - The IAMrole ARN is associated with the cluster, but the cluster cannot assume the IAMrole to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Identity and Access Management (IAM) role that is associated with a cluster.',
  })

export type DBClusterRole = z.infer<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = z.array(z.intersection(DBClusterRoleSchema, z.any()))

export type DBClusterRoles = z.infer<typeof DBClusterRolesSchema>

export const LogTypeListSchema = z.array(StringSchema)

export type LogTypeList = z.infer<typeof LogTypeListSchema>

export const DBClusterSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'Provides the list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'Specifies the number of days for which automatic snapshots are retained.',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-supplied cluster identifier. This identifier is the unique key that identifies a cluster.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the name of the cluster parameter group for the cluster.',
          }),
      )
      .exactOptional(),
    DBSubnetGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies information on the subnet group that is associated with the cluster, including the name, description, and subnets in the subnet group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this cluster.' }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the progress of the operation as a percentage.' }),
      )
      .exactOptional(),
    EarliestRestorableTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The earliest time to which a database can be restored with point-in-time restore.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the connection endpoint for the primary instance of the cluster.',
          }),
      )
      .exactOptional(),
    ReaderEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reader endpoint for the cluster. The reader endpoint for a cluster load balances connections across the Amazon DocumentDB replicas that are available in a cluster. As clients request new connections to the reader endpoint, Amazon DocumentDB distributes the connection requests among the Amazon DocumentDB replicas in the cluster. This functionality can help balance your read workload across multiple Amazon DocumentDB replicas in your cluster. </p> <p>If a failover occurs, and the Amazon DocumentDB replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Amazon DocumentDB replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the cluster has instances in multiple Availability Zones.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the name of the database engine to be used for this cluster.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the database engine version.' }),
      )
      .exactOptional(),
    LatestRestorableTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the latest time to which a database can be restored with point-in-time restore.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'Specifies the port that the database engine is listening on.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the master user name for the cluster.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    ReplicationSourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the identifier of the source cluster if this cluster is a secondary cluster.',
          }),
      )
      .exactOptional(),
    ReadReplicaIdentifiers: z
      .intersection(
        ReadReplicaIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more identifiers of the secondary clusters that are associated with this cluster.',
          }),
      )
      .exactOptional(),
    DBClusterMembers: z
      .intersection(
        DBClusterMemberListSchema,
        z.any().meta({ description: 'Provides the list of instances that make up the cluster.' }),
      )
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'Provides a list of virtual private cloud (VPC) security groups that the cluster belongs to.',
          }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the cluster is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster.',
          }),
      )
      .exactOptional(),
    DbClusterResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region-unique, immutable identifier for the cluster. This identifier is found in CloudTrail log entries whenever the KMS key for the cluster is accessed.',
          }),
      )
      .exactOptional(),
    DBClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the cluster.' }),
      )
      .exactOptional(),
    AssociatedRoles: z
      .intersection(
        DBClusterRolesSchema,
        z
          .any()
          .meta({
            description:
              'Provides a list of the Identity and Access Management (IAM) roles that are associated with the cluster. (IAM) roles that are associated with a cluster grant permission for the cluster to access other Amazon Web Services services on your behalf.',
          }),
      )
      .exactOptional(),
    CloneGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Identifies the clone group to which the DB cluster is associated.',
          }),
      )
      .exactOptional(),
    ClusterCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    EnabledCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that this cluster is configured to export to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about a cluster. ' })

export type DBCluster = z.infer<typeof DBClusterSchema>

export const CreateDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type CreateDBClusterResult = z.infer<typeof CreateDBClusterResultSchema>

export const DBClusterAlreadyExistsFaultSchema = z.any()

export type DBClusterAlreadyExistsFault = z.infer<typeof DBClusterAlreadyExistsFaultSchema>

export const InsufficientStorageClusterCapacityFaultSchema = z.any()

export type InsufficientStorageClusterCapacityFault = z.infer<
  typeof InsufficientStorageClusterCapacityFaultSchema
>

export const DBClusterQuotaExceededFaultSchema = z.any()

export type DBClusterQuotaExceededFault = z.infer<typeof DBClusterQuotaExceededFaultSchema>

export const StorageQuotaExceededFaultSchema = z.any()

export type StorageQuotaExceededFault = z.infer<typeof StorageQuotaExceededFaultSchema>

export const DBSubnetGroupNotFoundFaultSchema = z.any()

export type DBSubnetGroupNotFoundFault = z.infer<typeof DBSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = z.any()

export type InvalidVPCNetworkStateFault = z.infer<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidDBSubnetGroupStateFaultSchema = z.any()

export type InvalidDBSubnetGroupStateFault = z.infer<typeof InvalidDBSubnetGroupStateFaultSchema>

export const InvalidSubnetSchema = z.any()

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const DBClusterParameterGroupNotFoundFaultSchema = z.any()

export type DBClusterParameterGroupNotFoundFault = z.infer<
  typeof DBClusterParameterGroupNotFoundFaultSchema
>

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = z.any()

export type DBSubnetGroupDoesNotCoverEnoughAZs = z.infer<
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const GlobalClusterNotFoundFaultSchema = z.any()

export type GlobalClusterNotFoundFault = z.infer<typeof GlobalClusterNotFoundFaultSchema>

export const InvalidGlobalClusterStateFaultSchema = z.any()

export type InvalidGlobalClusterStateFault = z.infer<typeof InvalidGlobalClusterStateFaultSchema>

export const CreateDBClusterParameterGroupResultSchema = z.object({
  DBClusterParameterGroup: DBClusterParameterGroupSchema.exactOptional(),
})

export type CreateDBClusterParameterGroupResult = z.infer<
  typeof CreateDBClusterParameterGroupResultSchema
>

export const CreateDBClusterSnapshotResultSchema = z.object({
  DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional(),
})

export type CreateDBClusterSnapshotResult = z.infer<typeof CreateDBClusterSnapshotResultSchema>

export const EndpointSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the DNS address of the instance.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Specifies the port that the database engine is listening on.' }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Network information for accessing a cluster or instance. Client programs must specify a valid endpoint to access these Amazon DocumentDB resources.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Availability Zone.' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the identifier of the subnet.' }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z.any().meta({ description: 'Specifies the Availability Zone for the subnet.' }),
      )
      .exactOptional(),
    SubnetStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the status of the subnet.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Detailed information about a subnet. ' })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(z.intersection(SubnetSchema, z.any()))

export type SubnetList = z.infer<typeof SubnetListSchema>

export const DBSubnetGroupSchema = z
  .object({
    DBSubnetGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the subnet group.' }))
      .exactOptional(),
    DBSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the description of the subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the virtual private cloud (VPC) ID of the subnet group.',
          }),
      )
      .exactOptional(),
    SubnetGroupStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the status of the subnet group.' }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z
          .any()
          .meta({
            description: 'Detailed information about one or more subnets within a subnet group.',
          }),
      )
      .exactOptional(),
    DBSubnetGroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about a subnet group. ' })

export type DBSubnetGroup = z.infer<typeof DBSubnetGroupSchema>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const PendingCloudwatchLogsExportsSchema = z
  .object({
    LogTypesToEnable: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
          }),
      )
      .exactOptional(),
    LogTypesToDisable: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Log types that are in the process of being enabled. After they are enabled, these log types are exported to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
  })

export type PendingCloudwatchLogsExports = z.infer<typeof PendingCloudwatchLogsExportsSchema>

export const PendingModifiedValuesSchema = z
  .object({
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Contains the new <code>DBInstanceClass</code> for the instance that will be applied or is currently being applied. ',
          }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' Contains the new <code>AllocatedStorage</code> size for then instance that will be applied or is currently being applied. ',
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the pending or currently in-progress change of the master credentials for the instance.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Specifies the pending port for the instance.' }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the pending number of days for which automated backups are retained.',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the Single-AZ instance is to change to a Multi-AZ deployment.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the database engine version.' }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The license model for the instance.</p> <p>Valid values: <code>license-included</code>, <code>bring-your-own-license</code>, <code>general-public-license</code> </p>',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the new Provisioned IOPS value for the instance that will be applied or is currently being applied.',
          }),
      )
      .exactOptional(),
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Contains the new <code>DBInstanceIdentifier</code> for the instance that will be applied or is currently being applied. ',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Specifies the storage type to be associated with the instance.' }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the identifier of the certificate authority (CA) certificate for the DB instance.',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new subnet group for the instance. ' }),
      )
      .exactOptional(),
    PendingCloudwatchLogsExports: z
      .intersection(
        PendingCloudwatchLogsExportsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " One or more modified settings for an instance. These modified settings have been requested, but haven't been applied yet.",
  })

export type PendingModifiedValues = z.infer<typeof PendingModifiedValuesSchema>

export const DBInstanceStatusInfoSchema = z
  .object({
    StatusType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This value is currently "<code>read replication</code>."' }),
      )
      .exactOptional(),
    Normal: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that is <code>true</code> if the instance is operating normally, or <code>false</code> if the instance is in an error state.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Status of the instance. For a <code>StatusType</code> of read replica, the values can be <code>replicating</code>, error, <code>stopped</code>, or <code>terminated</code>.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Details of the error if there is an error for the instance. If the instance is not in an error state, this value is blank.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a list of status information for an instance.' })

export type DBInstanceStatusInfo = z.infer<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = z.array(
  z.intersection(DBInstanceStatusInfoSchema, z.any()),
)

export type DBInstanceStatusInfoList = z.infer<typeof DBInstanceStatusInfoListSchema>

export const DBInstanceSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-provided database identifier. This identifier is the unique key that identifies an instance.',
          }),
      )
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the name of the compute and memory capacity class of the instance.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the name of the database engine to be used for this instance.',
          }),
      )
      .exactOptional(),
    DBInstanceStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this database.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'Specifies the connection endpoint.' }),
      )
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Provides the date and time that the instance was created.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Specifies the number of days for which automatic snapshots are retained.',
          }),
      )
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'Provides a list of VPC security group elements that the instance belongs to.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the Availability Zone that the instance is located in.',
          }),
      )
      .exactOptional(),
    DBSubnetGroup: z
      .intersection(
        DBSubnetGroupSchema,
        z
          .any()
          .meta({
            description:
              'Specifies information on the subnet group that is associated with the instance, including the name, description, and subnets in the subnet group.',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    PendingModifiedValues: z
      .intersection(
        PendingModifiedValuesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that changes to the instance are pending. This element is included only when changes are pending. Specific changes are identified by subelements.',
          }),
      )
      .exactOptional(),
    LatestRestorableTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the latest time to which a database can be restored with point-in-time restore.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the database engine version.' }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Does not apply. This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Not supported. Amazon DocumentDB does not currently support public endpoints. The value of <code>PubliclyAccessible</code> is always <code>false</code>.',
          }),
      )
      .exactOptional(),
    StatusInfos: z
      .intersection(
        DBInstanceStatusInfoListSchema,
        z
          .any()
          .meta({
            description:
              'The status of a read replica. If the instance is not a read replica, this is blank.',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the name of the cluster that the instance is a member of if the instance is a member of a cluster.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether or not the instance is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted instance. ',
          }),
      )
      .exactOptional(),
    DbiResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region-unique, immutable identifier for the instance. This identifier is found in CloudTrail log entries whenever the KMS key for the instance is accessed.',
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the CA certificate for this DB instance.' }),
      )
      .exactOptional(),
    CopyTagsToSnapshot: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
          }),
      )
      .exactOptional(),
    PromotionTier: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.',
          }),
      )
      .exactOptional(),
    DBInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the instance.' }),
      )
      .exactOptional(),
    EnabledCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that this instance is configured to export to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an instance. ' })

export type DBInstance = z.infer<typeof DBInstanceSchema>

export const CreateDBInstanceResultSchema = z.object({
  DBInstance: DBInstanceSchema.exactOptional(),
})

export type CreateDBInstanceResult = z.infer<typeof CreateDBInstanceResultSchema>

export const DBInstanceAlreadyExistsFaultSchema = z.any()

export type DBInstanceAlreadyExistsFault = z.infer<typeof DBInstanceAlreadyExistsFaultSchema>

export const InsufficientDBInstanceCapacityFaultSchema = z.any()

export type InsufficientDBInstanceCapacityFault = z.infer<
  typeof InsufficientDBInstanceCapacityFaultSchema
>

export const DBSecurityGroupNotFoundFaultSchema = z.any()

export type DBSecurityGroupNotFoundFault = z.infer<typeof DBSecurityGroupNotFoundFaultSchema>

export const InstanceQuotaExceededFaultSchema = z.any()

export type InstanceQuotaExceededFault = z.infer<typeof InstanceQuotaExceededFaultSchema>

export const StorageTypeNotSupportedFaultSchema = z.any()

export type StorageTypeNotSupportedFault = z.infer<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = z.any()

export type AuthorizationNotFoundFault = z.infer<typeof AuthorizationNotFoundFaultSchema>

export const CreateDBSubnetGroupResultSchema = z.object({
  DBSubnetGroup: DBSubnetGroupSchema.exactOptional(),
})

export type CreateDBSubnetGroupResult = z.infer<typeof CreateDBSubnetGroupResultSchema>

export const DBSubnetGroupAlreadyExistsFaultSchema = z.any()

export type DBSubnetGroupAlreadyExistsFault = z.infer<typeof DBSubnetGroupAlreadyExistsFaultSchema>

export const DBSubnetGroupQuotaExceededFaultSchema = z.any()

export type DBSubnetGroupQuotaExceededFault = z.infer<typeof DBSubnetGroupQuotaExceededFaultSchema>

export const DBSubnetQuotaExceededFaultSchema = z.any()

export type DBSubnetQuotaExceededFault = z.infer<typeof DBSubnetQuotaExceededFaultSchema>

export const CreateEventSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type CreateEventSubscriptionResult = z.infer<typeof CreateEventSubscriptionResultSchema>

export const EventSubscriptionQuotaExceededFaultSchema = z.any()

export type EventSubscriptionQuotaExceededFault = z.infer<
  typeof EventSubscriptionQuotaExceededFaultSchema
>

export const SubscriptionAlreadyExistFaultSchema = z.any()

export type SubscriptionAlreadyExistFault = z.infer<typeof SubscriptionAlreadyExistFaultSchema>

export const SNSInvalidTopicFaultSchema = z.any()

export type SNSInvalidTopicFault = z.infer<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = z.any()

export type SNSNoAuthorizationFault = z.infer<typeof SNSNoAuthorizationFaultSchema>

export const SNSTopicArnNotFoundFaultSchema = z.any()

export type SNSTopicArnNotFoundFault = z.infer<typeof SNSTopicArnNotFoundFaultSchema>

export const SubscriptionCategoryNotFoundFaultSchema = z.any()

export type SubscriptionCategoryNotFoundFault = z.infer<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const GlobalClusterIdentifierSchema = z
  .string()
  .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(255)

export type GlobalClusterIdentifier = z.infer<typeof GlobalClusterIdentifierSchema>

export const ReadersArnListSchema = z.array(StringSchema)

export type ReadersArnList = z.infer<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = z
  .object({
    DBClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) for each Amazon DocumentDB cluster.',
          }),
      )
      .exactOptional(),
    Readers: z
      .intersection(
        ReadersArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global cluster.',
          }),
      )
      .exactOptional(),
    IsWriter: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether the Amazon DocumentDB cluster is the primary cluster (that is, has read-write capability) for the Amazon DocumentDB global cluster with which it is associated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A data structure with information about any primary and secondary clusters associated with an Amazon DocumentDB global clusters. ',
  })

export type GlobalClusterMember = z.infer<typeof GlobalClusterMemberSchema>

export const GlobalClusterMemberListSchema = z.array(
  z.intersection(GlobalClusterMemberSchema, z.any()),
)

export type GlobalClusterMemberList = z.infer<typeof GlobalClusterMemberListSchema>

export const GlobalClusterSchema = z
  .object({
    GlobalClusterIdentifier: z
      .intersection(
        GlobalClusterIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-supplied global cluster identifier. This identifier is the unique key that identifies a global cluster. ',
          }),
      )
      .exactOptional(),
    GlobalClusterResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in CloudTrail log entries whenever the KMS customer master key (CMK) for the cluster is accessed. ',
          }),
      )
      .exactOptional(),
    GlobalClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the global cluster.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this global cluster.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon DocumentDB database engine used by the global cluster. ',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the database engine version.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default database name within the new global cluster.' }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'The storage encryption setting for the global cluster.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'The deletion protection setting for the new global cluster.' }),
      )
      .exactOptional(),
    GlobalClusterMembers: z
      .intersection(
        GlobalClusterMemberListSchema,
        z
          .any()
          .meta({
            description:
              'The list of cluster IDs for secondary clusters within the global cluster. Currently limited to one item. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A data type representing an Amazon DocumentDB global cluster.' })

export type GlobalCluster = z.infer<typeof GlobalClusterSchema>

export const CreateGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type CreateGlobalClusterResult = z.infer<typeof CreateGlobalClusterResultSchema>

export const GlobalClusterAlreadyExistsFaultSchema = z.any()

export type GlobalClusterAlreadyExistsFault = z.infer<typeof GlobalClusterAlreadyExistsFaultSchema>

export const GlobalClusterQuotaExceededFaultSchema = z.any()

export type GlobalClusterQuotaExceededFault = z.infer<typeof GlobalClusterQuotaExceededFaultSchema>

export const DeleteDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type DeleteDBClusterResult = z.infer<typeof DeleteDBClusterResultSchema>

export const InvalidDBParameterGroupStateFaultSchema = z.any()

export type InvalidDBParameterGroupStateFault = z.infer<
  typeof InvalidDBParameterGroupStateFaultSchema
>

export const DeleteDBClusterSnapshotResultSchema = z.object({
  DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional(),
})

export type DeleteDBClusterSnapshotResult = z.infer<typeof DeleteDBClusterSnapshotResultSchema>

export const DeleteDBInstanceResultSchema = z.object({
  DBInstance: DBInstanceSchema.exactOptional(),
})

export type DeleteDBInstanceResult = z.infer<typeof DeleteDBInstanceResultSchema>

export const DBSnapshotAlreadyExistsFaultSchema = z.any()

export type DBSnapshotAlreadyExistsFault = z.infer<typeof DBSnapshotAlreadyExistsFaultSchema>

export const InvalidDBSubnetStateFaultSchema = z.any()

export type InvalidDBSubnetStateFault = z.infer<typeof InvalidDBSubnetStateFaultSchema>

export const DeleteEventSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type DeleteEventSubscriptionResult = z.infer<typeof DeleteEventSubscriptionResultSchema>

export const InvalidEventSubscriptionStateFaultSchema = z.any()

export type InvalidEventSubscriptionStateFault = z.infer<
  typeof InvalidEventSubscriptionStateFaultSchema
>

export const DeleteGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type DeleteGlobalClusterResult = z.infer<typeof DeleteGlobalClusterResultSchema>

export const CertificateSchema = z
  .object({
    CertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique key that identifies a certificate.</p> <p>Example: <code>rds-ca-2019</code> </p>',
          }),
      )
      .exactOptional(),
    CertificateType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '<p>The type of the certificate.</p> <p>Example: <code>CA</code> </p>',
          }),
      )
      .exactOptional(),
    Thumbprint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The thumbprint of the certificate.' }),
      )
      .exactOptional(),
    ValidFrom: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The starting date-time from which the certificate is valid.</p> <p>Example: <code>2019-07-31T17:57:09Z</code> </p>',
          }),
      )
      .exactOptional(),
    ValidTill: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date-time after which the certificate is no longer valid.</p> <p>Example: <code>2024-07-31T17:57:09Z</code> </p>',
          }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the certificate.</p> <p>Example: <code>arn:aws:rds:us-east-1::cert:rds-ca-2019</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A certificate authority (CA) certificate for an Amazon Web Services account.',
  })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateListSchema = z.array(z.intersection(CertificateSchema, z.any()))

export type CertificateList = z.infer<typeof CertificateListSchema>

export const CertificateMessageSchema = z.object({
  Certificates: z
    .intersection(
      CertificateListSchema,
      z.any().meta({ description: 'A list of certificates for this Amazon Web Services account.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided if the number of records retrieved is greater than <code>MaxRecords</code>. If this parameter is specified, the marker specifies the next record in the list. Including the value of <code>Marker</code> in the next call to <code>DescribeCertificates</code> results in the next page of certificates.',
        }),
    )
    .exactOptional(),
})

export type CertificateMessage = z.infer<typeof CertificateMessageSchema>

export const FilterValueListSchema = z.array(z.intersection(StringSchema, z.any()))

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the filter. Filter names are case sensitive.' }),
    ),
    Values: z.intersection(
      FilterValueListSchema,
      z.any().meta({ description: 'One or more filter values. Filter values are case sensitive.' }),
    ),
  })
  .meta({
    description:
      '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
  })

export type Filter = z.infer<typeof FilterSchema>

export const CertificateNotFoundFaultSchema = z.any()

export type CertificateNotFoundFault = z.infer<typeof CertificateNotFoundFaultSchema>

export const DBClusterParameterGroupListSchema = z.array(
  z.intersection(DBClusterParameterGroupSchema, z.any()),
)

export type DBClusterParameterGroupList = z.infer<typeof DBClusterParameterGroupListSchema>

export const DBClusterParameterGroupsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroups: z
      .intersection(
        DBClusterParameterGroupListSchema,
        z.any().meta({ description: 'A list of cluster parameter groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DBClusterParameterGroups</a>.' })

export type DBClusterParameterGroupsMessage = z.infer<typeof DBClusterParameterGroupsMessageSchema>

export const ApplyMethodSchema = z.enum(['immediate', 'pending-reboot'])

export type ApplyMethod = z.infer<typeof ApplyMethodSchema>

export const ParameterSchema = z
  .object({
    ParameterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the parameter.' }),
      )
      .exactOptional(),
    ParameterValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the value of the parameter.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides a description of the parameter.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the source of the parameter value.' }),
      )
      .exactOptional(),
    ApplyType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the engine-specific parameters type.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the valid data type for the parameter.' }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the valid range of values for the parameter.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
          }),
      )
      .exactOptional(),
    MinimumEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The earliest engine version to which the parameter can apply.' }),
      )
      .exactOptional(),
    ApplyMethod: z
      .intersection(
        ApplyMethodSchema,
        z.any().meta({ description: 'Indicates when to apply parameter updates.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an individual parameter.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersListSchema = z.array(z.intersection(ParameterSchema, z.any()))

export type ParametersList = z.infer<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = z
  .object({
    Parameters: z
      .intersection(
        ParametersListSchema,
        z
          .any()
          .meta({ description: 'Provides a list of parameters for the cluster parameter group.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DBClusterParameterGroup</a>.' })

export type DBClusterParameterGroupDetails = z.infer<typeof DBClusterParameterGroupDetailsSchema>

export const AttributeValueListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AttributeValueList = z.infer<typeof AttributeValueListSchema>

export const DBClusterSnapshotAttributeSchema = z
  .object({
    AttributeName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the manual cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual cluster snapshot.</p>',
          }),
      )
      .exactOptional(),
    AttributeValues: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The values for the manual cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If a value of <code>all</code> is in the list, then the manual cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the name and values of a manual cluster snapshot attribute.</p> <p>Manual cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual cluster snapshot.</p>',
  })

export type DBClusterSnapshotAttribute = z.infer<typeof DBClusterSnapshotAttributeSchema>

export const DBClusterSnapshotAttributeListSchema = z.array(
  z.intersection(DBClusterSnapshotAttributeSchema, z.any()),
)

export type DBClusterSnapshotAttributeList = z.infer<typeof DBClusterSnapshotAttributeListSchema>

export const DBClusterSnapshotAttributesResultSchema = z
  .object({
    DBClusterSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the cluster snapshot that the attributes apply to.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotAttributes: z
      .intersection(
        DBClusterSnapshotAttributeListSchema,
        z
          .any()
          .meta({ description: 'The list of attributes and values for the cluster snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about the attributes that are associated with a cluster snapshot.',
  })

export type DBClusterSnapshotAttributesResult = z.infer<
  typeof DBClusterSnapshotAttributesResultSchema
>

export const DescribeDBClusterSnapshotAttributesResultSchema = z.object({
  DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema.exactOptional(),
})

export type DescribeDBClusterSnapshotAttributesResult = z.infer<
  typeof DescribeDBClusterSnapshotAttributesResultSchema
>

export const DBClusterSnapshotListSchema = z.array(z.intersection(DBClusterSnapshotSchema, z.any()))

export type DBClusterSnapshotList = z.infer<typeof DBClusterSnapshotListSchema>

export const DBClusterSnapshotMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshots: z
      .intersection(
        DBClusterSnapshotListSchema,
        z.any().meta({ description: 'Provides a list of cluster snapshots.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeDBClusterSnapshots</a>.' })

export type DBClusterSnapshotMessage = z.infer<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = z.array(z.intersection(DBClusterSchema, z.any()))

export type DBClusterList = z.infer<typeof DBClusterListSchema>

export const DBClusterMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBClusters: z
      .intersection(DBClusterListSchema, z.any().meta({ description: 'A list of clusters.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeDBClusters</a>.' })

export type DBClusterMessage = z.infer<typeof DBClusterMessageSchema>

export const UpgradeTargetSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the upgrade target database engine.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the upgrade target database engine.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The version of the database engine that an instance can be upgraded to.',
          }),
      )
      .exactOptional(),
    AutoUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to <code>true</code>.',
          }),
      )
      .exactOptional(),
    IsMajorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether a database engine is upgraded to a major version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The version of the database engine that an instance can be upgraded to.' })

export type UpgradeTarget = z.infer<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = z.array(z.intersection(UpgradeTargetSchema, z.any()))

export type ValidUpgradeTargetList = z.infer<typeof ValidUpgradeTargetListSchema>

export const DBEngineVersionSchema = z
  .object({
    Engine: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the database engine.' }))
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number of the database engine.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the parameter group family for the database engine.' }),
      )
      .exactOptional(),
    DBEngineDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the database engine.' }),
      )
      .exactOptional(),
    DBEngineVersionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the database engine version.' }),
      )
      .exactOptional(),
    ValidUpgradeTarget: z
      .intersection(
        ValidUpgradeTargetListSchema,
        z
          .any()
          .meta({
            description:
              'A list of engine versions that this database engine version can be upgraded to.',
          }),
      )
      .exactOptional(),
    ExportableLogTypes: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The types of logs that the database engine has available for export to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    SupportsLogExportsToCloudwatchLogs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the engine version supports exporting the log types specified by <code>ExportableLogTypes</code> to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Detailed information about an engine version. ' })

export type DBEngineVersion = z.infer<typeof DBEngineVersionSchema>

export const DBEngineVersionListSchema = z.array(z.intersection(DBEngineVersionSchema, z.any()))

export type DBEngineVersionList = z.infer<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBEngineVersions: z
      .intersection(
        DBEngineVersionListSchema,
        z.any().meta({ description: 'Detailed information about one or more engine versions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeDBEngineVersions</a>.' })

export type DBEngineVersionMessage = z.infer<typeof DBEngineVersionMessageSchema>

export const DBInstanceListSchema = z.array(z.intersection(DBInstanceSchema, z.any()))

export type DBInstanceList = z.infer<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBInstances: z
      .intersection(
        DBInstanceListSchema,
        z.any().meta({ description: 'Detailed information about one or more instances. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeDBInstances</a>.' })

export type DBInstanceMessage = z.infer<typeof DBInstanceMessageSchema>

export const DBSubnetGroupsSchema = z.array(z.intersection(DBSubnetGroupSchema, z.any()))

export type DBSubnetGroups = z.infer<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBSubnetGroups: z
      .intersection(
        DBSubnetGroupsSchema,
        z.any().meta({ description: 'Detailed information about one or more subnet groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeDBSubnetGroups</a>.' })

export type DBSubnetGroupMessage = z.infer<typeof DBSubnetGroupMessageSchema>

export const EngineDefaultsSchema = z
  .object({
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cluster parameter group family to return the engine parameter information for.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z
          .any()
          .meta({ description: 'The parameters of a particular cluster parameter group family.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeEngineDefaultClusterParameters</code> operation. ',
  })

export type EngineDefaults = z.infer<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = z.object({
  EngineDefaults: EngineDefaultsSchema.exactOptional(),
})

export type DescribeEngineDefaultClusterParametersResult = z.infer<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const EventCategoriesMapSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source type that the returned categories belong to.' }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z.any().meta({ description: 'The event categories for the specified source type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An event source type, accompanied by one or more event category names.' })

export type EventCategoriesMap = z.infer<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = z.array(
  z.intersection(EventCategoriesMapSchema, z.any()),
)

export type EventCategoriesMapList = z.infer<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = z
  .object({
    EventCategoriesMapList: z
      .intersection(
        EventCategoriesMapListSchema,
        z.any().meta({ description: 'A list of event category maps.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeEventCategories</a>.' })

export type EventCategoriesMessage = z.infer<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = z.array(
  z.intersection(EventSubscriptionSchema, z.any()),
)

export type EventSubscriptionsList = z.infer<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    EventSubscriptionsList: z
      .intersection(
        EventSubscriptionsListSchema,
        z.any().meta({ description: 'A list of event subscriptions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeEventSubscriptions</a>.' })

export type EventSubscriptionsMessage = z.infer<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = z.enum([
  'db-instance',
  'db-parameter-group',
  'db-security-group',
  'db-snapshot',
  'db-cluster',
  'db-cluster-snapshot',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const EventSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the identifier for the source of the event.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z.any().meta({ description: 'Specifies the source type for this event.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'Provides the text of this event.' }))
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z.any().meta({ description: 'Specifies the category for the event.' }),
      )
      .exactOptional(),
    Date: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Specifies the date and time of the event.' }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an event.' })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(z.intersection(EventSchema, z.any()))

export type EventList = z.infer<typeof EventListSchema>

export const EventsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z.any().meta({ description: 'Detailed information about one or more events. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeEvents</a>.' })

export type EventsMessage = z.infer<typeof EventsMessageSchema>

export const GlobalClusterListSchema = z.array(z.intersection(GlobalClusterSchema, z.any()))

export type GlobalClusterList = z.infer<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = z.object({
  Marker: z.intersection(StringSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  GlobalClusters: z
    .intersection(GlobalClusterListSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type GlobalClustersMessage = z.infer<typeof GlobalClustersMessageSchema>

export const AvailabilityZoneListSchema = z.array(z.intersection(AvailabilityZoneSchema, z.any()))

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const OrderableDBInstanceOptionSchema = z
  .object({
    Engine: z
      .intersection(StringSchema, z.any().meta({ description: 'The engine type of an instance.' }))
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The engine version of an instance.' }),
      )
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The instance class for an instance.' }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The license model for an instance.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZoneListSchema,
        z.any().meta({ description: 'A list of Availability Zones for an instance.' }),
      )
      .exactOptional(),
    Vpc: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether an instance is in a virtual private cloud (VPC).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that are available for an instance.' })

export type OrderableDBInstanceOption = z.infer<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = z.array(
  z.intersection(OrderableDBInstanceOptionSchema, z.any()),
)

export type OrderableDBInstanceOptionsList = z.infer<typeof OrderableDBInstanceOptionsListSchema>

export const OrderableDBInstanceOptionsMessageSchema = z
  .object({
    OrderableDBInstanceOptions: z
      .intersection(
        OrderableDBInstanceOptionsListSchema,
        z
          .any()
          .meta({
            description: 'The options that are available for a particular orderable instance.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribeOrderableDBInstanceOptions</a>.' })

export type OrderableDBInstanceOptionsMessage = z.infer<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = z.array(
  z.intersection(ResourcePendingMaintenanceActionsSchema, z.any()),
)

export type PendingMaintenanceActions = z.infer<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = z
  .object({
    PendingMaintenanceActions: z
      .intersection(
        PendingMaintenanceActionsSchema,
        z.any().meta({ description: 'The maintenance actions to be applied.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>DescribePendingMaintenanceActions</a>.' })

export type PendingMaintenanceActionsMessage = z.infer<
  typeof PendingMaintenanceActionsMessageSchema
>

export const FailoverDBClusterResultSchema = z.object({
  DBCluster: DBClusterSchema.exactOptional(),
})

export type FailoverDBClusterResult = z.infer<typeof FailoverDBClusterResultSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagList = z.infer<typeof TagListSchema>

export const TagListMessageSchema = z
  .object({
    TagList: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of one or more tags.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of <a>ListTagsForResource</a>.' })

export type TagListMessage = z.infer<typeof TagListMessageSchema>

export const ModifyDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type ModifyDBClusterResult = z.infer<typeof ModifyDBClusterResultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = z.any()

export type InvalidDBSecurityGroupStateFault = z.infer<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const DBClusterParameterGroupNameMessageSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the name of a cluster parameter group.' })

export type DBClusterParameterGroupNameMessage = z.infer<
  typeof DBClusterParameterGroupNameMessageSchema
>

export const ModifyDBClusterSnapshotAttributeResultSchema = z.object({
  DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema.exactOptional(),
})

export type ModifyDBClusterSnapshotAttributeResult = z.infer<
  typeof ModifyDBClusterSnapshotAttributeResultSchema
>

export const SharedSnapshotQuotaExceededFaultSchema = z.any()

export type SharedSnapshotQuotaExceededFault = z.infer<
  typeof SharedSnapshotQuotaExceededFaultSchema
>

export const ModifyDBInstanceResultSchema = z.object({
  DBInstance: DBInstanceSchema.exactOptional(),
})

export type ModifyDBInstanceResult = z.infer<typeof ModifyDBInstanceResultSchema>

export const DBUpgradeDependencyFailureFaultSchema = z.any()

export type DBUpgradeDependencyFailureFault = z.infer<typeof DBUpgradeDependencyFailureFaultSchema>

export const ModifyDBSubnetGroupResultSchema = z.object({
  DBSubnetGroup: DBSubnetGroupSchema.exactOptional(),
})

export type ModifyDBSubnetGroupResult = z.infer<typeof ModifyDBSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = z.any()

export type SubnetAlreadyInUse = z.infer<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type ModifyEventSubscriptionResult = z.infer<typeof ModifyEventSubscriptionResultSchema>

export const ModifyGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type ModifyGlobalClusterResult = z.infer<typeof ModifyGlobalClusterResultSchema>

export const RebootDBInstanceResultSchema = z.object({
  DBInstance: DBInstanceSchema.exactOptional(),
})

export type RebootDBInstanceResult = z.infer<typeof RebootDBInstanceResultSchema>

export const RemoveFromGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type RemoveFromGlobalClusterResult = z.infer<typeof RemoveFromGlobalClusterResultSchema>

export const RemoveSourceIdentifierFromSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type RemoveSourceIdentifierFromSubscriptionResult = z.infer<
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema
>

export const RestoreDBClusterFromSnapshotResultSchema = z.object({
  DBCluster: DBClusterSchema.exactOptional(),
})

export type RestoreDBClusterFromSnapshotResult = z.infer<
  typeof RestoreDBClusterFromSnapshotResultSchema
>

export const InsufficientDBClusterCapacityFaultSchema = z.any()

export type InsufficientDBClusterCapacityFault = z.infer<
  typeof InsufficientDBClusterCapacityFaultSchema
>

export const InvalidDBSnapshotStateFaultSchema = z.any()

export type InvalidDBSnapshotStateFault = z.infer<typeof InvalidDBSnapshotStateFaultSchema>

export const InvalidRestoreFaultSchema = z.any()

export type InvalidRestoreFault = z.infer<typeof InvalidRestoreFaultSchema>

export const RestoreDBClusterToPointInTimeResultSchema = z.object({
  DBCluster: DBClusterSchema.exactOptional(),
})

export type RestoreDBClusterToPointInTimeResult = z.infer<
  typeof RestoreDBClusterToPointInTimeResultSchema
>

export const StartDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type StartDBClusterResult = z.infer<typeof StartDBClusterResultSchema>

export const StopDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type StopDBClusterResult = z.infer<typeof StopDBClusterResultSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon DocumentDB event notification subscription that you want to add a source identifier to.',
        }),
    ),
    SourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the event source to be added:</p> <ul> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>AddSourceIdentifierToSubscription</a>. ' })

export type AddSourceIdentifierToSubscriptionMessage = z.infer<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource Name .',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the Amazon DocumentDB resource.' }),
    ),
  })
  .meta({ description: 'Represents the input to <a>AddTagsToResource</a>. ' })

export type AddTagsToResourceMessage = z.infer<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = z
  .object({
    ResourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.',
        }),
    ),
    ApplyAction: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>',
        }),
    ),
    OptInType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource. </p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>ApplyPendingMaintenanceAction</a>. ' })

export type ApplyPendingMaintenanceActionMessage = z.infer<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const CloudwatchLogsExportConfigurationSchema = z
  .object({
    EnableLogTypes: z
      .intersection(
        LogTypeListSchema,
        z.any().meta({ description: 'The list of log types to enable.' }),
      )
      .exactOptional(),
    DisableLogTypes: z
      .intersection(
        LogTypeListSchema,
        z.any().meta({ description: 'The list of log types to disable.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
  })

export type CloudwatchLogsExportConfiguration = z.infer<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = z
  .object({
    SourceDBClusterParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid cluster parameter group.</p> </li> <li> <p>If the source cluster parameter group is in the same Amazon Web Services Region as the copy, specify a valid parameter group identifier; for example, <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source parameter group is in a different Amazon Web Services Region than the copy, specify a valid cluster parameter group ARN; for example, <code>arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group</code>.</p> </li> </ul>',
        }),
    ),
    TargetDBClusterParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the copied cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
        }),
    ),
    TargetDBClusterParameterGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the copied cluster parameter group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags that are to be assigned to the parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CopyDBClusterParameterGroup</a>. ' })

export type CopyDBClusterParameterGroupMessage = z.infer<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = z
  .object({
    SourceDBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster snapshot to copy. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the <i>available</i> state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid cluster snapshot ARN.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        }),
    ),
    TargetDBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the new cluster snapshot to create from the source cluster snapshot. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
        }),
    ),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. </p> <p>If you copy an encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the cluster snapshot is encrypted with the same KMS key as the source cluster snapshot.</p> <p>If you copy an encrypted cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted cluster snapshot to another Amazon Web Services Region, set <code>KmsKeyId</code> to the KMS key ID that you want to use to encrypt the copy of the cluster snapshot in the destination Region. KMS encryption keys are specific to the Amazon Web Services Region that they are created in, and you can't use encryption keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
          }),
      )
      .exactOptional(),
    PreSignedUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The URL that contains a Signature Version 4 signed request for the<code>CopyDBClusterSnapshot</code> API action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You must use the <code>PreSignedUrl</code> parameter when copying a cluster snapshot from another Amazon Web Services Region.</p> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a pre-signed URL that is a valid request for the operation that can be executed in the source Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API action that can be executed in the source Amazon Web Services Region that contains the cluster snapshot to be copied. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>SourceRegion</code> - The ID of the region that contains the snapshot to be copied.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The identifier for the the encrypted cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted cluster snapshot from the us-east-1 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks something like the following: <code>arn:aws:rds:us-east-1:12345678012:sample-cluster:sample-cluster-snapshot</code>.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new cluster snapshot to be created. This parameter isn't case sensitive.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CopyTags: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise <code>false</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the cluster snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CopyDBClusterSnapshot</a>. ' })

export type CopyDBClusterSnapshotMessage = z.infer<typeof CopyDBClusterSnapshotMessageSchema>

export const VpcSecurityGroupIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type VpcSecurityGroupIdList = z.infer<typeof VpcSecurityGroupIdListSchema>

export const CreateDBClusterMessageSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
        }),
    ),
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the cluster parameter group to associate with this cluster.',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'A list of EC2 VPC security groups to associate with this cluster. ',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A subnet group to associate with this cluster.</p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
          }),
      )
      .exactOptional(),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database engine to be used for this cluster.</p> <p>Valid values: <code>docdb</code> </p>',
        }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the database engine to use. The <code>--engine-version</code> will default to the latest major engine version. For production workloads, we recommend explicitly declaring this parameter with the intended major engine version.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The port number on which the instances in the cluster accept connections.',
          }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the master user for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 63 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot be a reserved word for the chosen database engine. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
          }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window. </p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the cluster.' }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'Specifies whether the cluster is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web Services account that owns the KMS encryption key that is used to encrypt the new cluster, you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>: </p> <ul> <li> <p>If the <code>StorageEncrypted</code> parameter is <code>true</code>, Amazon DocumentDB uses your default encryption key. </p> </li> </ul> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Regions.</p>',
          }),
      )
      .exactOptional(),
    PreSignedUrl: z
      .intersection(StringSchema, z.any().meta({ description: 'Not currently supported. ' }))
      .exactOptional(),
    EnableCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/event-auditing.html"> Auditing Amazon DocumentDB Events</a> and <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/profiling.html"> Profiling Amazon DocumentDB Operations</a>. ',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          }),
      )
      .exactOptional(),
    GlobalClusterIdentifier: z
      .intersection(
        GlobalClusterIdentifierSchema,
        z.any().meta({ description: 'The cluster identifier of the new global cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CreateDBCluster</a>. ' })

export type CreateDBClusterMessage = z.infer<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        }),
    ),
    DBParameterGroupFamily: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster parameter group family name.' }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the cluster parameter group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the cluster parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of <a>CreateDBClusterParameterGroup</a>.' })

export type CreateDBClusterParameterGroupMessage = z.infer<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = z
  .object({
    DBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        }),
    ),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the cluster snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of <a>CreateDBClusterSnapshot</a>.' })

export type CreateDBClusterSnapshotMessage = z.infer<typeof CreateDBClusterSnapshotMessageSchema>

export const CreateDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        }),
    ),
    DBInstanceClass: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The compute and memory capacity of the instance; for example, <code>db.r5.large</code>. ',
        }),
    ),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database engine to be used for this instance.</p> <p>Valid value: <code>docdb</code> </p>',
        }),
    ),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon EC2 Availability Zone that the instance is created in. </p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tags to be assigned to the instance. You can assign up to 10 tags to an instance.',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of the cluster that the instance will belong to.' }),
    ),
    CopyTagsToSnapshot: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
          }),
      )
      .exactOptional(),
    PromotionTier: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
          }),
      )
      .exactOptional(),
    EnablePerformanceInsights: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
          }),
      )
      .exactOptional(),
    PerformanceInsightsKMSKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CreateDBInstance</a>.' })

export type CreateDBInstanceMessage = z.infer<typeof CreateDBInstanceMessageSchema>

export const SubnetIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
    ),
    DBSubnetGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the subnet group.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'The Amazon EC2 subnet IDs for the subnet group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CreateDBSubnetGroup</a>.' })

export type CreateDBSubnetGroupMessage = z.infer<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the subscription.</p> <p>Constraints: The name must be fewer than 255 characters.</p>',
        }),
    ),
    SnsTopicArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the SNS topic created for event notification. Amazon SNS creates the ARN when you create a topic and subscribe to it.',
        }),
    ),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, you would set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-cluster</code>, <code>db-parameter-group</code>, <code>db-security-group</code>, <code>db-cluster-snapshot</code> </p>',
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of event categories for a <code>SourceType</code> that you want to subscribe to. ',
          }),
      )
      .exactOptional(),
    SourceIds: z
      .intersection(
        SourceIdsListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' A Boolean value; set to <code>true</code> to activate the subscription, set to <code>false</code> to create the subscription but not active it. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the event subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CreateEventSubscription</a>.' })

export type CreateEventSubscriptionMessage = z.infer<typeof CreateEventSubscriptionMessageSchema>

export const CreateGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      GlobalClusterIdentifierSchema,
      z.any().meta({ description: 'The cluster identifier of the new global cluster.' }),
    ),
    SourceDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This parameter is optional.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the database engine to be used for this cluster.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The engine version of the global cluster.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "The deletion protection setting for the new global cluster. The global cluster can't be deleted when deletion protection is enabled. ",
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon DocumentDB will not create a database in the global cluster you are creating.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'The storage encryption setting for the new global cluster. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>CreateGlobalCluster</a>.' })

export type CreateGlobalClusterMessage = z.infer<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
        }),
    ),
    SkipFinalSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p> Determines whether a final cluster snapshot is created before the cluster is deleted. If <code>true</code> is specified, no cluster snapshot is created. If <code>false</code> is specified, a cluster snapshot is created before the DB cluster is deleted. </p> <note> <p>If <code>SkipFinalSnapshot</code> is <code>false</code>, you must specify a <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    FinalDBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The cluster snapshot identifier of the new cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>. </p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to <code>true</code> results in an error. </p> </note> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DeleteDBCluster</a>.' })

export type DeleteDBClusterMessage = z.infer<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>You can't delete a default cluster parameter group.</p> </li> <li> <p>Cannot be associated with any clusters.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteDBClusterParameterGroup</a>.' })

export type DeleteDBClusterParameterGroupMessage = z.infer<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = z
  .object({
    DBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing cluster snapshot in the <code>available</code> state.</p>',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteDBClusterSnapshot</a>.' })

export type DeleteDBClusterSnapshotMessage = z.infer<typeof DeleteDBClusterSnapshotMessageSchema>

export const DeleteDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The instance identifier for the instance to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing instance.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteDBInstance</a>.' })

export type DeleteDBInstanceMessage = z.infer<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteDBSubnetGroup</a>.' })

export type DeleteDBSubnetGroupMessage = z.infer<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon DocumentDB event notification subscription that you want to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteEventSubscription</a>.' })

export type DeleteEventSubscriptionMessage = z.infer<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      GlobalClusterIdentifierSchema,
      z.any().meta({ description: 'The cluster identifier of the global cluster being deleted.' }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DeleteGlobalCluster</a>.' })

export type DeleteGlobalClusterMessage = z.infer<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = z.array(z.intersection(FilterSchema, z.any()))

export type FilterList = z.infer<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = z.object({
  CertificateIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user-supplied certificate identifier. If this parameter is specified, information for only the specified certificate is returned. If this parameter is omitted, a list of up to <code>MaxRecords</code> certificates is returned. This parameter is not case sensitive.</p> <p>Constraints</p> <ul> <li> <p>Must match an existing <code>CertificateIdentifier</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z.any().meta({ description: 'This parameter is not currently supported.' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Minimum: 20</p> </li> <li> <p>Maximum: 100</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeCertificatesMessage = z.infer<typeof DescribeCertificatesMessageSchema>

export const DescribeDBClusterParameterGroupsMessageSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a specific cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBClusterParameterGroups</a>.' })

export type DescribeDBClusterParameterGroupsMessage = z.infer<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a specific cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
        }),
    ),
    Source: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>. ',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBClusterParameters</a>.' })

export type DescribeDBClusterParametersMessage = z.infer<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = z
  .object({
    DBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the cluster snapshot to describe the attributes for.',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBClusterSnapshotAttributes</a>.' })

export type DescribeDBClusterSnapshotAttributesMessage = z.infer<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = z
  .object({
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be used with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case sensitive. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DBClusterSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A specific cluster snapshot identifier to describe. This parameter can't be used with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBClusterSnapshot</code>.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SnapshotType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all cluster snapshots that you have manually created for your Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual cluster snapshots that have been shared to your Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual cluster snapshots are returned. You can include shared cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public cluster snapshots with these results by setting the<code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    IncludeShared: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to include shared manual cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore, and otherwise <code>false</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludePublic: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to include manual cluster snapshots that are public and can be copied or restored by any Amazon Web Services account, and otherwise <code>false</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBClusterSnapshots</a>.' })

export type DescribeDBClusterSnapshotsMessage = z.infer<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = z
  .object({
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user-provided cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that specifies one or more clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only includes information about the clusters identified by these ARNs.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBClusters</a>.' })

export type DescribeDBClustersMessage = z.infer<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = z
  .object({
    Engine: z
      .intersection(StringSchema, z.any().meta({ description: 'The database engine to return.' }))
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The database engine version to return.</p> <p>Example: <code>3.6.0</code> </p>',
          }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a specific parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBParameterGroupFamily</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DefaultOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that only the default version of the specified engine or engine and major version combination is returned.',
          }),
      )
      .exactOptional(),
    ListSupportedCharacterSets: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version. ',
          }),
      )
      .exactOptional(),
    ListSupportedTimezones: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBEngineVersions</a>.' })

export type DescribeDBEngineVersionsMessage = z.infer<typeof DescribeDBEngineVersionsMessageSchema>

export const DescribeDBInstancesMessageSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user-provided instance identifier. If this parameter is specified, information from only the specific instance is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that specifies one or more instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only the information about the instances that are associated with the clusters that are identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only the information about the instances that are identified by these ARNs.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBInstances</a>.' })

export type DescribeDBInstancesMessage = z.infer<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = z
  .object({
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the subnet group to return details for.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeDBSubnetGroups</a>.' })

export type DescribeDBSubnetGroupsMessage = z.infer<typeof DescribeDBSubnetGroupsMessageSchema>

export const DescribeEngineDefaultClusterParametersMessageSchema = z
  .object({
    DBParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the cluster parameter group family to return the engine parameter information for.',
        }),
    ),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeEngineDefaultClusterParameters</a>.' })

export type DescribeEngineDefaultClusterParametersMessage = z.infer<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of source that is generating the events.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeEventCategories</a>.' })

export type DescribeEventCategoriesMessage = z.infer<typeof DescribeEventCategoriesMessageSchema>

export const DescribeEventSubscriptionsMessageSchema = z
  .object({
    SubscriptionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon DocumentDB event notification subscription that you want to describe.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeEventSubscriptions</a>.' })

export type DescribeEventSubscriptionsMessage = z.infer<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event source to retrieve events for. If no value is specified, all events are returned.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: '<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>',
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of event categories that trigger notifications for an event notification subscription.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeEvents</a>.' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = z.object({
  GlobalClusterIdentifier: z
    .intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "The user-supplied cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case-sensitive.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A filter that specifies one or more global DB clusters to describe.</p> <p>Supported filters: <code>db-cluster-id</code> accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list will only include information about the clusters identified by these ARNs.</p>',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results. ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeGlobalClustersMessage = z.infer<typeof DescribeGlobalClustersMessageSchema>

export const DescribeOrderableDBInstanceOptionsMessageSchema = z
  .object({
    Engine: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the engine to retrieve instance options for.' }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The engine version filter value. Specify this parameter to show only the available offerings that match the specified engine version.',
          }),
      )
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The instance class filter value. Specify this parameter to show only the available offerings that match the specified instance class.',
          }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The license model filter value. Specify this parameter to show only the available offerings that match the specified license model.',
          }),
      )
      .exactOptional(),
    Vpc: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The virtual private cloud (VPC) filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribeOrderableDBInstanceOptions</a>.' })

export type DescribeOrderableDBInstanceOptionsMessage = z.infer<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = z
  .object({
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ARN of a resource to return pending maintenance actions for.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only pending maintenance actions for the clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>DescribePendingMaintenanceActions</a>.' })

export type DescribePendingMaintenanceActionsMessage = z.infer<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const FailoverDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A cluster identifier to force a failover for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Amazon DocumentDB replica in the cluster. For example, <code>mydbcluster-replica1</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>FailoverDBCluster</a>.' })

export type FailoverDBClusterMessage = z.infer<typeof FailoverDBClusterMessageSchema>

export const KeyListSchema = z.array(StringSchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
        }),
    ),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ListTagsForResource</a>.' })

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The cluster identifier for the cluster that is being modified. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
        }),
    ),
    NewDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new cluster identifier for the cluster when renaming a cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
          }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that specifies whether the changes in this request and any pending changes are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster. If this parameter is set to <code>false</code>, changes to the cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter affects only the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values. If you set this parameter value to <code>false</code>, the changes to the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the cluster parameter group to use for the cluster.' }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              'A list of virtual private cloud (VPC) security groups that the cluster will belong to.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port number on which the cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The same port as the original cluster.</p>',
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
          }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    CloudwatchLogsExportConfiguration: z
      .intersection(
        CloudwatchLogsExportConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster. The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the database engine to which you want to upgrade. Modifying engine version is not supported on Amazon DocumentDB.',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ModifyDBCluster</a>.' })

export type ModifyDBClusterMessage = z.infer<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster parameter group to modify.' }),
    ),
    Parameters: z.intersection(
      ParametersListSchema,
      z
        .any()
        .meta({ description: 'A list of parameters in the cluster parameter group to modify.' }),
    ),
  })
  .meta({ description: 'Represents the input to <a>ModifyDBClusterParameterGroup</a>.' })

export type ModifyDBClusterParameterGroupMessage = z.infer<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = z
  .object({
    DBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the cluster snapshot to modify the attributes for.',
        }),
    ),
    AttributeName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this value to <code>restore</code>.</p>',
        }),
    ),
    ValuesToAdd: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account IDs. To make the manual cluster snapshot restorable by any Amazon Web Services account, set it to <code>all</code>. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want to be available to all Amazon Web Services accounts.</p>",
          }),
      )
      .exactOptional(),
    ValuesToRemove: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account identifiers. To remove authorization for any Amazon Web Services account to copy or restore the cluster snapshot, set it to <code>all</code> . If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual cluster snapshot.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ModifyDBClusterSnapshotAttribute</a>.' })

export type ModifyDBClusterSnapshotAttributeMessage = z.infer<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
        }),
    ),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new compute and memory capacity of the instance; for example, <code>db.r5.large</code>. Not all instance classes are available in all Amazon Web Services Regions. </p> <p>If you modify the instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request. </p> <p>Default: Uses existing setting.</p>',
          }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the instance. </p> <p> If this parameter is set to <code>false</code>, changes to the instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next reboot.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, changing this parameter causes a reboot of the instance. If you are moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Must be at least 30 minutes.</p>",
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
          }),
      )
      .exactOptional(),
    NewDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The new instance identifier for the instance when renaming an instance. When you change the instance identifier, an instance reboot occurs immediately if you set <code>Apply Immediately</code> to <code>true</code>. It occurs during the next maintenance window if you set <code>Apply Immediately</code> to <code>false</code>. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Indicates the certificate that needs to be associated with the instance.',
          }),
      )
      .exactOptional(),
    CopyTagsToSnapshot: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
          }),
      )
      .exactOptional(),
    PromotionTier: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
          }),
      )
      .exactOptional(),
    EnablePerformanceInsights: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
          }),
      )
      .exactOptional(),
    PerformanceInsightsKMSKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ModifyDBInstance</a>.' })

export type ModifyDBInstanceMessage = z.infer<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name for the subnet group. This value is stored as a lowercase string. You can't modify the default subnet group. </p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
        }),
    ),
    DBSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description for the subnet group.' }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'The Amazon EC2 subnet IDs for the subnet group.' }),
    ),
  })
  .meta({ description: 'Represents the input to <a>ModifyDBSubnetGroup</a>.' })

export type ModifyDBSubnetGroupMessage = z.infer<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the Amazon DocumentDB event notification subscription.',
        }),
    ),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of event categories for a <code>SourceType</code> that you want to subscribe to.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' A Boolean value; set to <code>true</code> to activate the subscription. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ModifyEventSubscription</a>.' })

export type ModifyEventSubscriptionMessage = z.infer<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the global cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global cluster.</p> </li> </ul>",
        }),
    ),
    NewGlobalClusterIdentifier: z
      .intersection(
        GlobalClusterIdentifierSchema,
        z
          .any()
          .meta({
            description:
              "<p>The new identifier for a global cluster when you modify a global cluster. This value is stored as a lowercase string.</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> <p>The first character must be a letter</p> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "Indicates if the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ModifyGlobalCluster</a>.' })

export type ModifyGlobalClusterMessage = z.infer<typeof ModifyGlobalClusterMessageSchema>

export const RebootDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
        }),
    ),
    ForceFailover: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p> When <code>true</code>, the reboot is conducted through a Multi-AZ failover. </p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for Multi-AZ.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>RebootDBInstance</a>.' })

export type RebootDBInstanceMessage = z.infer<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The cluster identifier to detach from the Amazon DocumentDB global cluster. ',
        }),
    ),
    DbClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon DocumentDB global cluster. ',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>RemoveFromGlobalCluster</a>.' })

export type RemoveFromGlobalClusterMessage = z.infer<typeof RemoveFromGlobalClusterMessageSchema>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon DocumentDB event notification subscription that you want to remove a source identifier from.',
        }),
    ),
    SourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The source identifier to be removed from the subscription, such as the instance identifier for an instance, or the name of a security group. ',
        }),
    ),
  })
  .meta({ description: 'Represents the input to <a>RemoveSourceIdentifierFromSubscription</a>.' })

export type RemoveSourceIdentifierFromSubscriptionMessage = z.infer<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource Name (ARN).',
        }),
    ),
    TagKeys: z.intersection(
      KeyListSchema,
      z.any().meta({ description: 'The tag key (name) of the tag to be removed.' }),
    ),
  })
  .meta({ description: 'Represents the input to <a>RemoveTagsFromResource</a>.' })

export type RemoveTagsFromResourceMessage = z.infer<typeof RemoveTagsFromResourceMessageSchema>

export const ResetDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster parameter group to reset.' }),
    ),
    ResetAllParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A value that is set to <code>true</code> to reset all parameters in the cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z
          .any()
          .meta({
            description:
              "A list of parameter names in the cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>ResetDBClusterParameterGroup</a>.' })

export type ResetDBClusterParameterGroupMessage = z.infer<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const RestoreDBClusterFromSnapshotMessageSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster can be created in.',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        }),
    ),
    SnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the snapshot or cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only the ARN to specify a snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing snapshot.</p> </li> </ul>',
        }),
    ),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The database engine to use for the new cluster.</p> <p>Default: The same as source.</p> <p>Constraint: Must be compatible with the engine of the source.</p>',
        }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version of the database engine to use for the new cluster.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>.</p> <p>Default: The same port as the original cluster.</p>',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the subnet group to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              'A list of virtual private cloud (VPC) security groups that the new cluster will belong to.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the restored cluster.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the snapshot or cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the snapshot or the cluster snapshot.</p> </li> <li> <p>If the snapshot or the cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    EnableCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the DB cluster parameter group to associate with this DB cluster.</p> <p> <i>Type:</i> String.       <i>Required:</i> No.</p> <p>If this argument is omitted, the default DB cluster parameter group is used. If supplied, must match the name of an existing default DB cluster parameter group. The string must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a letter, and it cannot end with a hyphen or contain two consecutive hyphens.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>RestoreDBClusterFromSnapshot</a>.' })

export type RestoreDBClusterFromSnapshotMessage = z.infer<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the new cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    RestoreType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>Constraints: You can't specify <code>copy-on-write</code> if the engine version of the source DB cluster is earlier than 1.11.</p> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
          }),
      )
      .exactOptional(),
    SourceDBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the source cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
        }),
    ),
    RestoreToTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time to restore the cluster to.</p> <p>Valid values: A time in Universal Coordinated Time (UTC) format.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the instance.</p> </li> <li> <p>Must be specified if the <code>UseLatestRestorableTime</code> parameter is not provided.</p> </li> <li> <p>Cannot be specified if the <code>UseLatestRestorableTime</code> parameter is <code>true</code>.</p> </li> <li> <p>Cannot be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code>.</p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
          }),
      )
      .exactOptional(),
    UseLatestRestorableTime: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that is set to <code>true</code> to restore the cluster to the latest restorable backup time, and <code>false</code> otherwise. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>RestoreToTime</code> parameter is provided.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The default port for the engine.</p>',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The subnet group name to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({ description: 'A list of VPC security groups that the new cluster belongs to.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the restored cluster.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new cluster and encrypt the new cluster with an KMS key that is different from the KMS key used to encrypt the source cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the cluster is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the source cluster.</p> </li> <li> <p>If the cluster is not encrypted, then the restored cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a cluster that is not encrypted, then the restore request is rejected.</p>',
          }),
      )
      .exactOptional(),
    EnableCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input to <a>RestoreDBClusterToPointInTime</a>.' })

export type RestoreDBClusterToPointInTimeMessage = z.infer<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const StartDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the cluster to restart. Example: <code>docdb-2019-05-28-15-24-52</code> ',
      }),
  ),
})

export type StartDBClusterMessage = z.infer<typeof StartDBClusterMessageSchema>

export const StopDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the cluster to stop. Example: <code>docdb-2019-05-28-15-24-52</code> ',
      }),
  ),
})

export type StopDBClusterMessage = z.infer<typeof StopDBClusterMessageSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string(),
    SourceIdentifier: z.string(),
    Action: z.literal('AddSourceIdentifierToSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAddSourceIdentifierToSubscriptionHandler = defineHandler({
  query: z.object({
    Action: z.literal('AddSourceIdentifierToSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAddTagsToResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(TagSchema, z.any())),
    ),
    Action: z.literal('AddTagsToResource'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAddTagsToResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: z.object({
    ResourceIdentifier: z.string(),
    ApplyAction: z.string(),
    OptInType: z.string(),
    Action: z.literal('ApplyPendingMaintenanceAction'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionApplyPendingMaintenanceActionHandler = defineHandler({
  query: z.object({
    Action: z.literal('ApplyPendingMaintenanceAction'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    SourceDBClusterParameterGroupIdentifier: z.string(),
    TargetDBClusterParameterGroupIdentifier: z.string(),
    TargetDBClusterParameterGroupDescription: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CopyDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCopyDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CopyDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCopyDBClusterSnapshotHandler = defineHandler({
  query: z.object({
    SourceDBClusterSnapshotIdentifier: z.string(),
    TargetDBClusterSnapshotIdentifier: z.string(),
    KmsKeyId: z.string().exactOptional(),
    PreSignedUrl: z.string().exactOptional(),
    CopyTags: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CopyDBClusterSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCopyDBClusterSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('CopyDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDBClusterHandler = defineHandler({
  query: z.object({
    AvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBClusterIdentifier: z.string(),
    DBClusterParameterGroupName: z.string().exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    DBSubnetGroupName: z.string().exactOptional(),
    Engine: z.string(),
    EngineVersion: z.string().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MasterUsername: z.string().exactOptional(),
    MasterUserPassword: z.string().exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    StorageEncrypted: z.stringbool().exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    PreSignedUrl: z.string().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255)
      .exactOptional(),
    Action: z.literal('CreateDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string(),
    DBParameterGroupFamily: z.string(),
    Description: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDBClusterSnapshotHandler = defineHandler({
  query: z.object({
    DBClusterSnapshotIdentifier: z.string(),
    DBClusterIdentifier: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateDBClusterSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDBClusterSnapshotHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateDBClusterSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDBInstanceHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string(),
    DBInstanceClass: z.string(),
    Engine: z.string(),
    AvailabilityZone: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    DBClusterIdentifier: z.string(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    PromotionTier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    EnablePerformanceInsights: z.stringbool().exactOptional(),
    PerformanceInsightsKMSKeyId: z.string().exactOptional(),
    Action: z.literal('CreateDBInstance'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDBInstanceHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateDBSubnetGroupHandler = defineHandler({
  query: z.object({
    DBSubnetGroupName: z.string(),
    DBSubnetGroupDescription: z.string(),
    SubnetIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateDBSubnetGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateDBSubnetGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateDBSubnetGroup'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateEventSubscriptionHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string(),
    SnsTopicArn: z.string(),
    SourceType: z.string().exactOptional(),
    EventCategories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    SourceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Enabled: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateEventSubscriptionHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateGlobalClusterHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255),
    SourceDBClusterIdentifier: z.string().exactOptional(),
    Engine: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    DatabaseName: z.string().exactOptional(),
    StorageEncrypted: z.stringbool().exactOptional(),
    Action: z.literal('CreateGlobalCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateGlobalClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    SkipFinalSnapshot: z.stringbool().exactOptional(),
    FinalDBSnapshotIdentifier: z.string().exactOptional(),
    Action: z.literal('DeleteDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string(),
    Action: z.literal('DeleteDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: z.object({
    DBClusterSnapshotIdentifier: z.string(),
    Action: z.literal('DeleteDBClusterSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDBClusterSnapshotHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteDBClusterSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDBInstanceHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string(),
    Action: z.literal('DeleteDBInstance'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDBInstanceHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteDBInstance'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteDBSubnetGroupHandler = defineHandler({
  query: z.object({
    DBSubnetGroupName: z.string(),
    Action: z.literal('DeleteDBSubnetGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteDBSubnetGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteDBSubnetGroup'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteEventSubscriptionHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string(),
    Action: z.literal('DeleteEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteEventSubscriptionHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteGlobalClusterHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255),
    Action: z.literal('DeleteGlobalCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteGlobalClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeCertificatesHandler = defineHandler({
  query: z.object({
    CertificateIdentifier: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCertificates'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeCertificatesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeCertificates'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterParameterGroups'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBClusterParameterGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterParameterGroups'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBClusterParametersHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string(),
    Source: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterParameters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBClusterParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterParameters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: z.object({
    DBClusterSnapshotIdentifier: z.string(),
    Action: z.literal('DescribeDBClusterSnapshotAttributes'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBClusterSnapshotAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeDBClusterSnapshotAttributes'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string().exactOptional(),
    DBClusterSnapshotIdentifier: z.string().exactOptional(),
    SnapshotType: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    IncludeShared: z.stringbool().exactOptional(),
    IncludePublic: z.stringbool().exactOptional(),
    Action: z.literal('DescribeDBClusterSnapshots'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBClusterSnapshotsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterSnapshots'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBClustersHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBClustersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBEngineVersionsHandler = defineHandler({
  query: z.object({
    Engine: z.string().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    DBParameterGroupFamily: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    DefaultOnly: z.stringbool().exactOptional(),
    ListSupportedCharacterSets: z.stringbool().exactOptional(),
    ListSupportedTimezones: z.stringbool().exactOptional(),
    Action: z.literal('DescribeDBEngineVersions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBEngineVersionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBEngineVersions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBInstancesHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBInstances'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBInstancesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBInstances'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: z.object({
    DBSubnetGroupName: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBSubnetGroups'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeDBSubnetGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBSubnetGroups'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: z.object({
    DBParameterGroupFamily: z.string(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEngineDefaultClusterParameters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEngineDefaultClusterParametersHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeEngineDefaultClusterParameters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEventCategoriesHandler = defineHandler({
  query: z.object({
    SourceType: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Action: z.literal('DescribeEventCategories'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEventCategoriesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeEventCategories'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEventSubscriptionsHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEventSubscriptions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEventSubscriptionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEventSubscriptions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeEventsHandler = defineHandler({
  query: z.object({
    SourceIdentifier: z.string().exactOptional(),
    SourceType: z
      .enum([
        'db-instance',
        'db-parameter-group',
        'db-security-group',
        'db-snapshot',
        'db-cluster',
        'db-cluster-snapshot',
      ])
      .exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    EventCategories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEvents'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeEventsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEvents'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeGlobalClustersHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255)
      .exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeGlobalClusters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeGlobalClustersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeGlobalClusters'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: z.object({
    Engine: z.string(),
    EngineVersion: z.string().exactOptional(),
    DBInstanceClass: z.string().exactOptional(),
    LicenseModel: z.string().exactOptional(),
    Vpc: z.stringbool().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeOrderableDBInstanceOptions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeOrderableDBInstanceOptionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeOrderableDBInstanceOptions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: z.object({
    ResourceIdentifier: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribePendingMaintenanceActions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribePendingMaintenanceActionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribePendingMaintenanceActions'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionFailoverDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string().exactOptional(),
    TargetDBInstanceIdentifier: z.string().exactOptional(),
    Action: z.literal('FailoverDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionFailoverDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('FailoverDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionListTagsForResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The name of the filter. Filter names are case sensitive.',
                    }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description: 'One or more filter values. Filter values are case sensitive.',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Action: z.literal('ListTagsForResource'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionListTagsForResourceHandler = defineHandler({
  query: z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    NewDBClusterIdentifier: z.string().exactOptional(),
    ApplyImmediately: z.stringbool().exactOptional(),
    BackupRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBClusterParameterGroupName: z.string().exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MasterUserPassword: z.string().exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    CloudwatchLogsExportConfiguration: z
      .object({
        EnableLogTypes: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StringSchema),
            ),
            z.any().meta({ description: 'The list of log types to enable.' }),
          )
          .exactOptional(),
        DisableLogTypes: z
          .intersection(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StringSchema),
            ),
            z.any().meta({ description: 'The list of log types to disable.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
      })
      .exactOptional(),
    EngineVersion: z.string().exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    Action: z.literal('ModifyDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string(),
    Parameters: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.intersection(
          z
            .object({
              ParameterName: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Specifies the name of the parameter.' }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Specifies the value of the parameter.' }),
                )
                .exactOptional(),
              Description: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Provides a description of the parameter.' }),
                )
                .exactOptional(),
              Source: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Indicates the source of the parameter value.' }),
                )
                .exactOptional(),
              ApplyType: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Specifies the engine-specific parameters type.' }),
                )
                .exactOptional(),
              DataType: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'Specifies the valid data type for the parameter.' }),
                )
                .exactOptional(),
              AllowedValues: z
                .intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'Specifies the valid range of values for the parameter.',
                    }),
                )
                .exactOptional(),
              IsModifiable: z
                .intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                    }),
                )
                .exactOptional(),
              MinimumEngineVersion: z
                .intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description: 'The earliest engine version to which the parameter can apply.',
                    }),
                )
                .exactOptional(),
              ApplyMethod: z
                .intersection(
                  ApplyMethodSchema,
                  z.any().meta({ description: 'Indicates when to apply parameter updates.' }),
                )
                .exactOptional(),
            })
            .meta({ description: 'Detailed information about an individual parameter.' }),
          z.any(),
        ),
      ),
    ),
    Action: z.literal('ModifyDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: z.object({
    DBClusterSnapshotIdentifier: z.string(),
    AttributeName: z.string(),
    ValuesToAdd: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ValuesToRemove: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('ModifyDBClusterSnapshotAttribute'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyDBClusterSnapshotAttributeHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyDBClusterSnapshotAttribute'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyDBInstanceHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string(),
    DBInstanceClass: z.string().exactOptional(),
    ApplyImmediately: z.stringbool().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    NewDBInstanceIdentifier: z.string().exactOptional(),
    CACertificateIdentifier: z.string().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    PromotionTier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    EnablePerformanceInsights: z.stringbool().exactOptional(),
    PerformanceInsightsKMSKeyId: z.string().exactOptional(),
    Action: z.literal('ModifyDBInstance'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyDBInstanceHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyDBSubnetGroupHandler = defineHandler({
  query: z.object({
    DBSubnetGroupName: z.string(),
    DBSubnetGroupDescription: z.string().exactOptional(),
    SubnetIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Action: z.literal('ModifyDBSubnetGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyDBSubnetGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyEventSubscriptionHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string(),
    SnsTopicArn: z.string().exactOptional(),
    SourceType: z.string().exactOptional(),
    EventCategories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Enabled: z.stringbool().exactOptional(),
    Action: z.literal('ModifyEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyEventSubscriptionHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyEventSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyGlobalClusterHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255),
    NewGlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255)
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    Action: z.literal('ModifyGlobalCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyGlobalClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyGlobalCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRebootDBInstanceHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string(),
    ForceFailover: z.stringbool().exactOptional(),
    Action: z.literal('RebootDBInstance'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRebootDBInstanceHandler = defineHandler({
  query: z.object({ Action: z.literal('RebootDBInstance'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemoveFromGlobalClusterHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255),
    DbClusterIdentifier: z.string(),
    Action: z.literal('RemoveFromGlobalCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemoveFromGlobalClusterHandler = defineHandler({
  query: z.object({
    Action: z.literal('RemoveFromGlobalCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: z.object({
    SubscriptionName: z.string(),
    SourceIdentifier: z.string(),
    Action: z.literal('RemoveSourceIdentifierFromSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemoveSourceIdentifierFromSubscriptionHandler = defineHandler({
  query: z.object({
    Action: z.literal('RemoveSourceIdentifierFromSubscription'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemoveTagsFromResourceHandler = defineHandler({
  query: z.object({
    ResourceName: z.string(),
    TagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
    Action: z.literal('RemoveTagsFromResource'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemoveTagsFromResourceHandler = defineHandler({
  query: z.object({
    Action: z.literal('RemoveTagsFromResource'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionResetDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    DBClusterParameterGroupName: z.string(),
    ResetAllParameters: z.stringbool().exactOptional(),
    Parameters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                ParameterName: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'Specifies the name of the parameter.' }),
                  )
                  .exactOptional(),
                ParameterValue: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'Specifies the value of the parameter.' }),
                  )
                  .exactOptional(),
                Description: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'Provides a description of the parameter.' }),
                  )
                  .exactOptional(),
                Source: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'Indicates the source of the parameter value.' }),
                  )
                  .exactOptional(),
                ApplyType: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'Specifies the engine-specific parameters type.' }),
                  )
                  .exactOptional(),
                DataType: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({ description: 'Specifies the valid data type for the parameter.' }),
                  )
                  .exactOptional(),
                AllowedValues: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description: 'Specifies the valid range of values for the parameter.',
                      }),
                  )
                  .exactOptional(),
                IsModifiable: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                      }),
                  )
                  .exactOptional(),
                MinimumEngineVersion: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The earliest engine version to which the parameter can apply.',
                      }),
                  )
                  .exactOptional(),
                ApplyMethod: z
                  .intersection(
                    ApplyMethodSchema,
                    z.any().meta({ description: 'Indicates when to apply parameter updates.' }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Detailed information about an individual parameter.' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Action: z.literal('ResetDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionResetDBClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ResetDBClusterParameterGroup'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: z.object({
    AvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    DBClusterIdentifier: z.string(),
    SnapshotIdentifier: z.string(),
    Engine: z.string(),
    EngineVersion: z.string().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBSubnetGroupName: z.string().exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    DBClusterParameterGroupName: z.string().exactOptional(),
    Action: z.literal('RestoreDBClusterFromSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRestoreDBClusterFromSnapshotHandler = defineHandler({
  query: z.object({
    Action: z.literal('RestoreDBClusterFromSnapshot'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    RestoreType: z.string().exactOptional(),
    SourceDBClusterIdentifier: z.string(),
    RestoreToTime: z.iso.datetime({ offset: true }).exactOptional(),
    UseLatestRestorableTime: z.stringbool().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBSubnetGroupName: z.string().exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    Action: z.literal('RestoreDBClusterToPointInTime'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRestoreDBClusterToPointInTimeHandler = defineHandler({
  query: z.object({
    Action: z.literal('RestoreDBClusterToPointInTime'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionStartDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    Action: z.literal('StartDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionStartDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('StartDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionStopDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    Action: z.literal('StopDBCluster'),
    Version: z.literal('2014-10-31'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionStopDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('StopDBCluster'), Version: z.literal('2014-10-31') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
