import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const SourceIdsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SourceIdsList',
})

export type SourceIdsList = Static<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'EventCategoriesList',
})

export type EventCategoriesList = Static<typeof EventCategoriesListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const EventSubscriptionSchema = Type.Object(
  {
    CustomerAwsId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services customer account that is associated with the Amazon DocumentDB event notification subscription.',
        }),
      ]),
    ),
    CustSubscriptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon DocumentDB event notification subscription ID.' }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The topic ARN of the Amazon DocumentDB event notification subscription.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the Amazon DocumentDB event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: <code>creating</code>, <code>modifying</code>, <code>deleting</code>, <code>active</code>, <code>no-permission</code>, <code>topic-not-exist</code> </p> <p>The <code>no-permission</code> status indicates that Amazon DocumentDB no longer has permission to post to the SNS topic. The <code>topic-not-exist</code> status indicates that the topic was deleted after the subscription was created.</p>',
        }),
      ]),
    ),
    SubscriptionCreationTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time at which the Amazon DocumentDB event notification subscription was created.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The source type for the Amazon DocumentDB event notification subscription.',
        }),
      ]),
    ),
    SourceIdsList: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            'A list of source IDs for the Amazon DocumentDB event notification subscription.',
        }),
      ]),
    ),
    EventCategoriesList: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            'A list of event categories for the Amazon DocumentDB event notification subscription.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the subscription is enabled. A value of <code>true</code> indicates that the subscription is enabled.',
        }),
      ]),
    ),
    EventSubscriptionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the event subscription.' }),
      ]),
    ),
  },
  {
    ref: 'EventSubscription',
    description: 'Detailed information about an event to which you have subscribed.',
  },
)

export type EventSubscription = Static<typeof EventSubscriptionSchema>

export const AddSourceIdentifierToSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'AddSourceIdentifierToSubscriptionResult' },
)

export type AddSourceIdentifierToSubscriptionResult = Static<
  typeof AddSourceIdentifierToSubscriptionResultSchema
>

export const SubscriptionNotFoundFaultSchema = Type.Any({ ref: 'SubscriptionNotFoundFault' })

export type SubscriptionNotFoundFault = Static<typeof SubscriptionNotFoundFaultSchema>

export const SourceNotFoundFaultSchema = Type.Any({ ref: 'SourceNotFoundFault' })

export type SourceNotFoundFault = Static<typeof SourceNotFoundFaultSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with \"<code>aws:</code>\" or \"<code>rds:</code>\". The string can contain only the set of Unicode letters, digits, white space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'Metadata assigned to an Amazon DocumentDB resource consisting of a key-value pair.',
  },
)

export type Tag = Static<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = Type.Any({ ref: 'DBInstanceNotFoundFault' })

export type DBInstanceNotFoundFault = Static<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = Type.Any({ ref: 'DBSnapshotNotFoundFault' })

export type DBSnapshotNotFoundFault = Static<typeof DBSnapshotNotFoundFaultSchema>

export const DBClusterNotFoundFaultSchema = Type.Any({ ref: 'DBClusterNotFoundFault' })

export type DBClusterNotFoundFault = Static<typeof DBClusterNotFoundFaultSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const PendingMaintenanceActionSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of pending maintenance action that is available for the resource.',
        }),
      ]),
    ),
    AutoAppliedAfterDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
        }),
      ]),
    ),
    ForcedApplyDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date when the maintenance action is automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
        }),
      ]),
    ),
    OptInStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates the type of opt-in request that has been received for the resource.',
        }),
      ]),
    ),
    CurrentApplyDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The effective date when the pending maintenance action is applied to the resource.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A description providing more detail about the maintenance action.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingMaintenanceAction',
    description: 'Provides information about a pending maintenance action for a resource.',
  },
)

export type PendingMaintenanceAction = Static<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = Type.Array(
  Type.Intersect([PendingMaintenanceActionSchema, Type.Any()]),
  { ref: 'PendingMaintenanceActionDetails' },
)

export type PendingMaintenanceActionDetails = Static<typeof PendingMaintenanceActionDetailsSchema>

export const ResourcePendingMaintenanceActionsSchema = Type.Object(
  {
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource that has pending maintenance actions.',
        }),
      ]),
    ),
    PendingMaintenanceActionDetails: Type.Optional(
      Type.Intersect([
        PendingMaintenanceActionDetailsSchema,
        Type.Any({
          description:
            'A list that provides details about the pending maintenance actions for the resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourcePendingMaintenanceActions',
    description: 'Represents the output of <a>ApplyPendingMaintenanceAction</a>. ',
  },
)

export type ResourcePendingMaintenanceActions = Static<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResultSchema = Type.Object(
  { ResourcePendingMaintenanceActions: Type.Optional(ResourcePendingMaintenanceActionsSchema) },
  { ref: 'ApplyPendingMaintenanceActionResult' },
)

export type ApplyPendingMaintenanceActionResult = Static<
  typeof ApplyPendingMaintenanceActionResultSchema
>

export const ResourceNotFoundFaultSchema = Type.Any({ ref: 'ResourceNotFoundFault' })

export type ResourceNotFoundFault = Static<typeof ResourceNotFoundFaultSchema>

export const InvalidDBClusterStateFaultSchema = Type.Any({ ref: 'InvalidDBClusterStateFault' })

export type InvalidDBClusterStateFault = Static<typeof InvalidDBClusterStateFaultSchema>

export const InvalidDBInstanceStateFaultSchema = Type.Any({ ref: 'InvalidDBInstanceStateFault' })

export type InvalidDBInstanceStateFault = Static<typeof InvalidDBInstanceStateFaultSchema>

export const DBClusterParameterGroupSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the name of the cluster parameter group.' }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the name of the parameter group family that this cluster parameter group is compatible with.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the customer-specified description for this cluster parameter group.',
        }),
      ]),
    ),
    DBClusterParameterGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the cluster parameter group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterParameterGroup',
    description: 'Detailed information about a cluster parameter group. ',
  },
)

export type DBClusterParameterGroup = Static<typeof DBClusterParameterGroupSchema>

export const CopyDBClusterParameterGroupResultSchema = Type.Object(
  { DBClusterParameterGroup: Type.Optional(DBClusterParameterGroupSchema) },
  { ref: 'CopyDBClusterParameterGroupResult' },
)

export type CopyDBClusterParameterGroupResult = Static<
  typeof CopyDBClusterParameterGroupResultSchema
>

export const DBParameterGroupNotFoundFaultSchema = Type.Any({
  ref: 'DBParameterGroupNotFoundFault',
})

export type DBParameterGroupNotFoundFault = Static<typeof DBParameterGroupNotFoundFaultSchema>

export const DBParameterGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'DBParameterGroupQuotaExceededFault',
})

export type DBParameterGroupQuotaExceededFault = Static<
  typeof DBParameterGroupQuotaExceededFaultSchema
>

export const DBParameterGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'DBParameterGroupAlreadyExistsFault',
})

export type DBParameterGroupAlreadyExistsFault = Static<
  typeof DBParameterGroupAlreadyExistsFaultSchema
>

export const AvailabilityZonesSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AvailabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DBClusterSnapshotSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'Provides the list of Amazon EC2 Availability Zones that instances in the cluster snapshot can be restored in.',
        }),
      ]),
    ),
    DBClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the identifier for the cluster snapshot.' }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the cluster identifier of the cluster that this cluster snapshot was created from.',
        }),
      ]),
    ),
    SnapshotCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Provides the time when the snapshot was taken, in UTC.' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the name of the database engine.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the status of this cluster snapshot.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the port that the cluster was listening on at the time of the snapshot.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the virtual private cloud (VPC) ID that is associated with the cluster snapshot.',
        }),
      ]),
    ),
    ClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the master user name for the cluster snapshot.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the version of the database engine for this cluster snapshot.',
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the type of the cluster snapshot.' }),
      ]),
    ),
    PercentProgress: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Specifies the percentage of the estimated data that has been transferred.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the cluster snapshot is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster snapshot.',
        }),
      ]),
    ),
    DBClusterSnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the cluster snapshot.' }),
      ]),
    ),
    SourceDBClusterSnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the cluster snapshot was copied from a source cluster snapshot, the ARN for the source cluster snapshot; otherwise, a null value.',
        }),
      ]),
    ),
  },
  { ref: 'DBClusterSnapshot', description: 'Detailed information about a cluster snapshot. ' },
)

export type DBClusterSnapshot = Static<typeof DBClusterSnapshotSchema>

export const CopyDBClusterSnapshotResultSchema = Type.Object(
  { DBClusterSnapshot: Type.Optional(DBClusterSnapshotSchema) },
  { ref: 'CopyDBClusterSnapshotResult' },
)

export type CopyDBClusterSnapshotResult = Static<typeof CopyDBClusterSnapshotResultSchema>

export const DBClusterSnapshotAlreadyExistsFaultSchema = Type.Any({
  ref: 'DBClusterSnapshotAlreadyExistsFault',
})

export type DBClusterSnapshotAlreadyExistsFault = Static<
  typeof DBClusterSnapshotAlreadyExistsFaultSchema
>

export const DBClusterSnapshotNotFoundFaultSchema = Type.Any({
  ref: 'DBClusterSnapshotNotFoundFault',
})

export type DBClusterSnapshotNotFoundFault = Static<typeof DBClusterSnapshotNotFoundFaultSchema>

export const InvalidDBClusterSnapshotStateFaultSchema = Type.Any({
  ref: 'InvalidDBClusterSnapshotStateFault',
})

export type InvalidDBClusterSnapshotStateFault = Static<
  typeof InvalidDBClusterSnapshotStateFaultSchema
>

export const SnapshotQuotaExceededFaultSchema = Type.Any({ ref: 'SnapshotQuotaExceededFault' })

export type SnapshotQuotaExceededFault = Static<typeof SnapshotQuotaExceededFaultSchema>

export const KMSKeyNotAccessibleFaultSchema = Type.Any({ ref: 'KMSKeyNotAccessibleFault' })

export type KMSKeyNotAccessibleFault = Static<typeof KMSKeyNotAccessibleFaultSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const ReadReplicaIdentifierListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'ReadReplicaIdentifierList' },
)

export type ReadReplicaIdentifierList = Static<typeof ReadReplicaIdentifierListSchema>

export const DBClusterMemberSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the instance identifier for this member of the cluster.',
        }),
      ]),
    ),
    IsClusterWriter: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that is <code>true</code> if the cluster member is the primary instance for the cluster and <code>false</code> otherwise.',
        }),
      ]),
    ),
    DBClusterParameterGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the status of the cluster parameter group for this member of the DB cluster.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterMember',
    description: 'Contains information about an instance that is part of a cluster.',
  },
)

export type DBClusterMember = Static<typeof DBClusterMemberSchema>

export const DBClusterMemberListSchema = Type.Array(
  Type.Intersect([DBClusterMemberSchema, Type.Any()]),
  { ref: 'DBClusterMemberList' },
)

export type DBClusterMemberList = Static<typeof DBClusterMemberListSchema>

export const VpcSecurityGroupMembershipSchema = Type.Object(
  {
    VpcSecurityGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VPC security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the VPC security group.' }),
      ]),
    ),
  },
  {
    ref: 'VpcSecurityGroupMembership',
    description:
      'Used as a response element for queries on virtual private cloud (VPC) security group membership.',
  },
)

export type VpcSecurityGroupMembership = Static<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = Type.Array(
  Type.Intersect([VpcSecurityGroupMembershipSchema, Type.Any()]),
  { ref: 'VpcSecurityGroupMembershipList' },
)

export type VpcSecurityGroupMembershipList = Static<typeof VpcSecurityGroupMembershipListSchema>

export const DBClusterRoleSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAMrole that is associated with the DB cluster.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Describes the state of association between the IAMrole and the cluster. The <code>Status</code> property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - The IAMrole ARN is associated with the cluster and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - The IAMrole ARN is being associated with the cluster.</p> </li> <li> <p> <code>INVALID</code> - The IAMrole ARN is associated with the cluster, but the cluster cannot assume the IAMrole to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterRole',
    description:
      'Describes an Identity and Access Management (IAM) role that is associated with a cluster.',
  },
)

export type DBClusterRole = Static<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = Type.Array(Type.Intersect([DBClusterRoleSchema, Type.Any()]), {
  ref: 'DBClusterRoles',
})

export type DBClusterRoles = Static<typeof DBClusterRolesSchema>

export const LogTypeListSchema = Type.Array(StringSchema, { ref: 'LogTypeList' })

export type LogTypeList = Static<typeof LogTypeListSchema>

export const DBClusterSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'Provides the list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'Specifies the number of days for which automatic snapshots are retained.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a user-supplied cluster identifier. This identifier is the unique key that identifies a cluster.',
        }),
      ]),
    ),
    DBClusterParameterGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the name of the cluster parameter group for the cluster.',
        }),
      ]),
    ),
    DBSubnetGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies information on the subnet group that is associated with the cluster, including the name, description, and subnets in the subnet group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this cluster.' }),
      ]),
    ),
    PercentProgress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the progress of the operation as a percentage.' }),
      ]),
    ),
    EarliestRestorableTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The earliest time to which a database can be restored with point-in-time restore.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the connection endpoint for the primary instance of the cluster.',
        }),
      ]),
    ),
    ReaderEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The reader endpoint for the cluster. The reader endpoint for a cluster load balances connections across the Amazon DocumentDB replicas that are available in a cluster. As clients request new connections to the reader endpoint, Amazon DocumentDB distributes the connection requests among the Amazon DocumentDB replicas in the cluster. This functionality can help balance your read workload across multiple Amazon DocumentDB replicas in your cluster. </p> <p>If a failover occurs, and the Amazon DocumentDB replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Amazon DocumentDB replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the cluster has instances in multiple Availability Zones.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the name of the database engine to be used for this cluster.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the database engine version.' }),
      ]),
    ),
    LatestRestorableTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Specifies the latest time to which a database can be restored with point-in-time restore.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Specifies the port that the database engine is listening on.' }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the master user name for the cluster.' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    ReplicationSourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the identifier of the source cluster if this cluster is a secondary cluster.',
        }),
      ]),
    ),
    ReadReplicaIdentifiers: Type.Optional(
      Type.Intersect([
        ReadReplicaIdentifierListSchema,
        Type.Any({
          description:
            'Contains one or more identifiers of the secondary clusters that are associated with this cluster.',
        }),
      ]),
    ),
    DBClusterMembers: Type.Optional(
      Type.Intersect([
        DBClusterMemberListSchema,
        Type.Any({ description: 'Provides the list of instances that make up the cluster.' }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'Provides a list of virtual private cloud (VPC) security groups that the cluster belongs to.',
        }),
      ]),
    ),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the cluster is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted cluster.',
        }),
      ]),
    ),
    DbClusterResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region-unique, immutable identifier for the cluster. This identifier is found in CloudTrail log entries whenever the KMS key for the cluster is accessed.',
        }),
      ]),
    ),
    DBClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the cluster.' }),
      ]),
    ),
    AssociatedRoles: Type.Optional(
      Type.Intersect([
        DBClusterRolesSchema,
        Type.Any({
          description:
            'Provides a list of the Identity and Access Management (IAM) roles that are associated with the cluster. (IAM) roles that are associated with a cluster grant permission for the cluster to access other Amazon Web Services services on your behalf.',
        }),
      ]),
    ),
    CloneGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Identifies the clone group to which the DB cluster is associated.',
        }),
      ]),
    ),
    ClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Specifies the time when the cluster was created, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    EnabledCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that this cluster is configured to export to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DBCluster', description: 'Detailed information about a cluster. ' },
)

export type DBCluster = Static<typeof DBClusterSchema>

export const CreateDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'CreateDBClusterResult' },
)

export type CreateDBClusterResult = Static<typeof CreateDBClusterResultSchema>

export const DBClusterAlreadyExistsFaultSchema = Type.Any({ ref: 'DBClusterAlreadyExistsFault' })

export type DBClusterAlreadyExistsFault = Static<typeof DBClusterAlreadyExistsFaultSchema>

export const InsufficientStorageClusterCapacityFaultSchema = Type.Any({
  ref: 'InsufficientStorageClusterCapacityFault',
})

export type InsufficientStorageClusterCapacityFault = Static<
  typeof InsufficientStorageClusterCapacityFaultSchema
>

export const DBClusterQuotaExceededFaultSchema = Type.Any({ ref: 'DBClusterQuotaExceededFault' })

export type DBClusterQuotaExceededFault = Static<typeof DBClusterQuotaExceededFaultSchema>

export const StorageQuotaExceededFaultSchema = Type.Any({ ref: 'StorageQuotaExceededFault' })

export type StorageQuotaExceededFault = Static<typeof StorageQuotaExceededFaultSchema>

export const DBSubnetGroupNotFoundFaultSchema = Type.Any({ ref: 'DBSubnetGroupNotFoundFault' })

export type DBSubnetGroupNotFoundFault = Static<typeof DBSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = Type.Any({ ref: 'InvalidVPCNetworkStateFault' })

export type InvalidVPCNetworkStateFault = Static<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidDBSubnetGroupStateFaultSchema = Type.Any({
  ref: 'InvalidDBSubnetGroupStateFault',
})

export type InvalidDBSubnetGroupStateFault = Static<typeof InvalidDBSubnetGroupStateFaultSchema>

export const InvalidSubnetSchema = Type.Any({ ref: 'InvalidSubnet' })

export type InvalidSubnet = Static<typeof InvalidSubnetSchema>

export const DBClusterParameterGroupNotFoundFaultSchema = Type.Any({
  ref: 'DBClusterParameterGroupNotFoundFault',
})

export type DBClusterParameterGroupNotFoundFault = Static<
  typeof DBClusterParameterGroupNotFoundFaultSchema
>

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = Type.Any({
  ref: 'DBSubnetGroupDoesNotCoverEnoughAZs',
})

export type DBSubnetGroupDoesNotCoverEnoughAZs = Static<
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const GlobalClusterNotFoundFaultSchema = Type.Any({ ref: 'GlobalClusterNotFoundFault' })

export type GlobalClusterNotFoundFault = Static<typeof GlobalClusterNotFoundFaultSchema>

export const InvalidGlobalClusterStateFaultSchema = Type.Any({
  ref: 'InvalidGlobalClusterStateFault',
})

export type InvalidGlobalClusterStateFault = Static<typeof InvalidGlobalClusterStateFaultSchema>

export const CreateDBClusterParameterGroupResultSchema = Type.Object(
  { DBClusterParameterGroup: Type.Optional(DBClusterParameterGroupSchema) },
  { ref: 'CreateDBClusterParameterGroupResult' },
)

export type CreateDBClusterParameterGroupResult = Static<
  typeof CreateDBClusterParameterGroupResultSchema
>

export const CreateDBClusterSnapshotResultSchema = Type.Object(
  { DBClusterSnapshot: Type.Optional(DBClusterSnapshotSchema) },
  { ref: 'CreateDBClusterSnapshotResult' },
)

export type CreateDBClusterSnapshotResult = Static<typeof CreateDBClusterSnapshotResultSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the DNS address of the instance.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Specifies the port that the database engine is listening on.' }),
      ]),
    ),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
        }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'Network information for accessing a cluster or instance. Client programs must specify a valid endpoint to access these Amazon DocumentDB resources.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Availability Zone.' }),
      ]),
    ),
  },
  { ref: 'AvailabilityZone', description: 'Information about an Availability Zone.' },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SubnetSchema = Type.Object(
  {
    SubnetIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the identifier of the subnet.' }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'Specifies the Availability Zone for the subnet.' }),
      ]),
    ),
    SubnetStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the status of the subnet.' }),
      ]),
    ),
  },
  { ref: 'Subnet', description: ' Detailed information about a subnet. ' },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(Type.Intersect([SubnetSchema, Type.Any()]), {
  ref: 'SubnetList',
})

export type SubnetList = Static<typeof SubnetListSchema>

export const DBSubnetGroupSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the subnet group.' })]),
    ),
    DBSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the description of the subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the virtual private cloud (VPC) ID of the subnet group.',
        }),
      ]),
    ),
    SubnetGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the status of the subnet group.' }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({
          description: 'Detailed information about one or more subnets within a subnet group.',
        }),
      ]),
    ),
    DBSubnetGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB subnet group.' }),
      ]),
    ),
  },
  { ref: 'DBSubnetGroup', description: 'Detailed information about a subnet group. ' },
)

export type DBSubnetGroup = Static<typeof DBSubnetGroupSchema>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const PendingCloudwatchLogsExportsSchema = Type.Object(
  {
    LogTypesToEnable: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
        }),
      ]),
    ),
    LogTypesToDisable: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'Log types that are in the process of being enabled. After they are enabled, these log types are exported to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingCloudwatchLogsExports',
    description:
      'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
  },
)

export type PendingCloudwatchLogsExports = Static<typeof PendingCloudwatchLogsExportsSchema>

export const PendingModifiedValuesSchema = Type.Object(
  {
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Contains the new <code>DBInstanceClass</code> for the instance that will be applied or is currently being applied. ',
        }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            ' Contains the new <code>AllocatedStorage</code> size for then instance that will be applied or is currently being applied. ',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the pending or currently in-progress change of the master credentials for the instance.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Specifies the pending port for the instance.' }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Specifies the pending number of days for which automated backups are retained.',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Indicates that the Single-AZ instance is to change to a Multi-AZ deployment.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the database engine version.' }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The license model for the instance.</p> <p>Valid values: <code>license-included</code>, <code>bring-your-own-license</code>, <code>general-public-license</code> </p>',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Specifies the new Provisioned IOPS value for the instance that will be applied or is currently being applied.',
        }),
      ]),
    ),
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Contains the new <code>DBInstanceIdentifier</code> for the instance that will be applied or is currently being applied. ',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the storage type to be associated with the instance.' }),
      ]),
    ),
    CACertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the identifier of the certificate authority (CA) certificate for the DB instance.',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new subnet group for the instance. ' }),
      ]),
    ),
    PendingCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        PendingCloudwatchLogsExportsSchema,
        Type.Any({
          description:
            'A list of the log types whose configuration is still pending. These log types are in the process of being activated or deactivated.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingModifiedValues',
    description:
      " One or more modified settings for an instance. These modified settings have been requested, but haven't been applied yet.",
  },
)

export type PendingModifiedValues = Static<typeof PendingModifiedValuesSchema>

export const DBInstanceStatusInfoSchema = Type.Object(
  {
    StatusType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This value is currently "<code>read replication</code>."' }),
      ]),
    ),
    Normal: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that is <code>true</code> if the instance is operating normally, or <code>false</code> if the instance is in an error state.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Status of the instance. For a <code>StatusType</code> of read replica, the values can be <code>replicating</code>, error, <code>stopped</code>, or <code>terminated</code>.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Details of the error if there is an error for the instance. If the instance is not in an error state, this value is blank.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBInstanceStatusInfo',
    description: 'Provides a list of status information for an instance.',
  },
)

export type DBInstanceStatusInfo = Static<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = Type.Array(
  Type.Intersect([DBInstanceStatusInfoSchema, Type.Any()]),
  { ref: 'DBInstanceStatusInfoList' },
)

export type DBInstanceStatusInfoList = Static<typeof DBInstanceStatusInfoListSchema>

export const DBInstanceSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a user-provided database identifier. This identifier is the unique key that identifies an instance.',
        }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the name of the compute and memory capacity class of the instance.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the name of the database engine to be used for this instance.',
        }),
      ]),
    ),
    DBInstanceStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this database.' }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'Specifies the connection endpoint.' }),
      ]),
    ),
    InstanceCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Provides the date and time that the instance was created.' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>. ',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Specifies the number of days for which automatic snapshots are retained.',
        }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'Provides a list of VPC security group elements that the instance belongs to.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the Availability Zone that the instance is located in.',
        }),
      ]),
    ),
    DBSubnetGroup: Type.Optional(
      Type.Intersect([
        DBSubnetGroupSchema,
        Type.Any({
          description:
            'Specifies information on the subnet group that is associated with the instance, including the name, description, and subnets in the subnet group.',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(
      Type.Intersect([
        PendingModifiedValuesSchema,
        Type.Any({
          description:
            'Specifies that changes to the instance are pending. This element is included only when changes are pending. Specific changes are identified by subelements.',
        }),
      ]),
    ),
    LatestRestorableTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Specifies the latest time to which a database can be restored with point-in-time restore.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the database engine version.' }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Does not apply. This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Not supported. Amazon DocumentDB does not currently support public endpoints. The value of <code>PubliclyAccessible</code> is always <code>false</code>.',
        }),
      ]),
    ),
    StatusInfos: Type.Optional(
      Type.Intersect([
        DBInstanceStatusInfoListSchema,
        Type.Any({
          description:
            'The status of a read replica. If the instance is not a read replica, this is blank.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the name of the cluster that the instance is a member of if the instance is a member of a cluster.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether or not the instance is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' If <code>StorageEncrypted</code> is <code>true</code>, the KMS key identifier for the encrypted instance. ',
        }),
      ]),
    ),
    DbiResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region-unique, immutable identifier for the instance. This identifier is found in CloudTrail log entries whenever the KMS key for the instance is accessed.',
        }),
      ]),
    ),
    CACertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the CA certificate for this DB instance.' }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.',
        }),
      ]),
    ),
    DBInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the instance.' }),
      ]),
    ),
    EnabledCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that this instance is configured to export to CloudWatch Logs.',
        }),
      ]),
    ),
  },
  { ref: 'DBInstance', description: 'Detailed information about an instance. ' },
)

export type DBInstance = Static<typeof DBInstanceSchema>

export const CreateDBInstanceResultSchema = Type.Object(
  { DBInstance: Type.Optional(DBInstanceSchema) },
  { ref: 'CreateDBInstanceResult' },
)

export type CreateDBInstanceResult = Static<typeof CreateDBInstanceResultSchema>

export const DBInstanceAlreadyExistsFaultSchema = Type.Any({ ref: 'DBInstanceAlreadyExistsFault' })

export type DBInstanceAlreadyExistsFault = Static<typeof DBInstanceAlreadyExistsFaultSchema>

export const InsufficientDBInstanceCapacityFaultSchema = Type.Any({
  ref: 'InsufficientDBInstanceCapacityFault',
})

export type InsufficientDBInstanceCapacityFault = Static<
  typeof InsufficientDBInstanceCapacityFaultSchema
>

export const DBSecurityGroupNotFoundFaultSchema = Type.Any({ ref: 'DBSecurityGroupNotFoundFault' })

export type DBSecurityGroupNotFoundFault = Static<typeof DBSecurityGroupNotFoundFaultSchema>

export const InstanceQuotaExceededFaultSchema = Type.Any({ ref: 'InstanceQuotaExceededFault' })

export type InstanceQuotaExceededFault = Static<typeof InstanceQuotaExceededFaultSchema>

export const StorageTypeNotSupportedFaultSchema = Type.Any({ ref: 'StorageTypeNotSupportedFault' })

export type StorageTypeNotSupportedFault = Static<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = Type.Any({ ref: 'AuthorizationNotFoundFault' })

export type AuthorizationNotFoundFault = Static<typeof AuthorizationNotFoundFaultSchema>

export const CreateDBSubnetGroupResultSchema = Type.Object(
  { DBSubnetGroup: Type.Optional(DBSubnetGroupSchema) },
  { ref: 'CreateDBSubnetGroupResult' },
)

export type CreateDBSubnetGroupResult = Static<typeof CreateDBSubnetGroupResultSchema>

export const DBSubnetGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'DBSubnetGroupAlreadyExistsFault',
})

export type DBSubnetGroupAlreadyExistsFault = Static<typeof DBSubnetGroupAlreadyExistsFaultSchema>

export const DBSubnetGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'DBSubnetGroupQuotaExceededFault',
})

export type DBSubnetGroupQuotaExceededFault = Static<typeof DBSubnetGroupQuotaExceededFaultSchema>

export const DBSubnetQuotaExceededFaultSchema = Type.Any({ ref: 'DBSubnetQuotaExceededFault' })

export type DBSubnetQuotaExceededFault = Static<typeof DBSubnetQuotaExceededFaultSchema>

export const CreateEventSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'CreateEventSubscriptionResult' },
)

export type CreateEventSubscriptionResult = Static<typeof CreateEventSubscriptionResultSchema>

export const EventSubscriptionQuotaExceededFaultSchema = Type.Any({
  ref: 'EventSubscriptionQuotaExceededFault',
})

export type EventSubscriptionQuotaExceededFault = Static<
  typeof EventSubscriptionQuotaExceededFaultSchema
>

export const SubscriptionAlreadyExistFaultSchema = Type.Any({
  ref: 'SubscriptionAlreadyExistFault',
})

export type SubscriptionAlreadyExistFault = Static<typeof SubscriptionAlreadyExistFaultSchema>

export const SNSInvalidTopicFaultSchema = Type.Any({ ref: 'SNSInvalidTopicFault' })

export type SNSInvalidTopicFault = Static<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = Type.Any({ ref: 'SNSNoAuthorizationFault' })

export type SNSNoAuthorizationFault = Static<typeof SNSNoAuthorizationFaultSchema>

export const SNSTopicArnNotFoundFaultSchema = Type.Any({ ref: 'SNSTopicArnNotFoundFault' })

export type SNSTopicArnNotFoundFault = Static<typeof SNSTopicArnNotFoundFaultSchema>

export const SubscriptionCategoryNotFoundFaultSchema = Type.Any({
  ref: 'SubscriptionCategoryNotFoundFault',
})

export type SubscriptionCategoryNotFoundFault = Static<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const GlobalClusterIdentifierSchema = Type.String({
  ref: 'GlobalClusterIdentifier',
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export type GlobalClusterIdentifier = Static<typeof GlobalClusterIdentifierSchema>

export const ReadersArnListSchema = Type.Array(StringSchema, { ref: 'ReadersArnList' })

export type ReadersArnList = Static<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = Type.Object(
  {
    DBClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for each Amazon DocumentDB cluster.',
        }),
      ]),
    ),
    Readers: Type.Optional(
      Type.Intersect([
        ReadersArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global cluster.',
        }),
      ]),
    ),
    IsWriter: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the Amazon DocumentDB cluster is the primary cluster (that is, has read-write capability) for the Amazon DocumentDB global cluster with which it is associated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalClusterMember',
    description:
      'A data structure with information about any primary and secondary clusters associated with an Amazon DocumentDB global clusters. ',
  },
)

export type GlobalClusterMember = Static<typeof GlobalClusterMemberSchema>

export const GlobalClusterMemberListSchema = Type.Array(
  Type.Intersect([GlobalClusterMemberSchema, Type.Any()]),
  { ref: 'GlobalClusterMemberList' },
)

export type GlobalClusterMemberList = Static<typeof GlobalClusterMemberListSchema>

export const GlobalClusterSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            'Contains a user-supplied global cluster identifier. This identifier is the unique key that identifies a global cluster. ',
        }),
      ]),
    ),
    GlobalClusterResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in CloudTrail log entries whenever the KMS customer master key (CMK) for the cluster is accessed. ',
        }),
      ]),
    ),
    GlobalClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the global cluster.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this global cluster.' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon DocumentDB database engine used by the global cluster. ',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the database engine version.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default database name within the new global cluster.' }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'The storage encryption setting for the global cluster.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'The deletion protection setting for the new global cluster.' }),
      ]),
    ),
    GlobalClusterMembers: Type.Optional(
      Type.Intersect([
        GlobalClusterMemberListSchema,
        Type.Any({
          description:
            'The list of cluster IDs for secondary clusters within the global cluster. Currently limited to one item. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalCluster',
    description: 'A data type representing an Amazon DocumentDB global cluster.',
  },
)

export type GlobalCluster = Static<typeof GlobalClusterSchema>

export const CreateGlobalClusterResultSchema = Type.Object(
  { GlobalCluster: Type.Optional(GlobalClusterSchema) },
  { ref: 'CreateGlobalClusterResult' },
)

export type CreateGlobalClusterResult = Static<typeof CreateGlobalClusterResultSchema>

export const GlobalClusterAlreadyExistsFaultSchema = Type.Any({
  ref: 'GlobalClusterAlreadyExistsFault',
})

export type GlobalClusterAlreadyExistsFault = Static<typeof GlobalClusterAlreadyExistsFaultSchema>

export const GlobalClusterQuotaExceededFaultSchema = Type.Any({
  ref: 'GlobalClusterQuotaExceededFault',
})

export type GlobalClusterQuotaExceededFault = Static<typeof GlobalClusterQuotaExceededFaultSchema>

export const DeleteDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'DeleteDBClusterResult' },
)

export type DeleteDBClusterResult = Static<typeof DeleteDBClusterResultSchema>

export const InvalidDBParameterGroupStateFaultSchema = Type.Any({
  ref: 'InvalidDBParameterGroupStateFault',
})

export type InvalidDBParameterGroupStateFault = Static<
  typeof InvalidDBParameterGroupStateFaultSchema
>

export const DeleteDBClusterSnapshotResultSchema = Type.Object(
  { DBClusterSnapshot: Type.Optional(DBClusterSnapshotSchema) },
  { ref: 'DeleteDBClusterSnapshotResult' },
)

export type DeleteDBClusterSnapshotResult = Static<typeof DeleteDBClusterSnapshotResultSchema>

export const DeleteDBInstanceResultSchema = Type.Object(
  { DBInstance: Type.Optional(DBInstanceSchema) },
  { ref: 'DeleteDBInstanceResult' },
)

export type DeleteDBInstanceResult = Static<typeof DeleteDBInstanceResultSchema>

export const DBSnapshotAlreadyExistsFaultSchema = Type.Any({ ref: 'DBSnapshotAlreadyExistsFault' })

export type DBSnapshotAlreadyExistsFault = Static<typeof DBSnapshotAlreadyExistsFaultSchema>

export const InvalidDBSubnetStateFaultSchema = Type.Any({ ref: 'InvalidDBSubnetStateFault' })

export type InvalidDBSubnetStateFault = Static<typeof InvalidDBSubnetStateFaultSchema>

export const DeleteEventSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'DeleteEventSubscriptionResult' },
)

export type DeleteEventSubscriptionResult = Static<typeof DeleteEventSubscriptionResultSchema>

export const InvalidEventSubscriptionStateFaultSchema = Type.Any({
  ref: 'InvalidEventSubscriptionStateFault',
})

export type InvalidEventSubscriptionStateFault = Static<
  typeof InvalidEventSubscriptionStateFaultSchema
>

export const DeleteGlobalClusterResultSchema = Type.Object(
  { GlobalCluster: Type.Optional(GlobalClusterSchema) },
  { ref: 'DeleteGlobalClusterResult' },
)

export type DeleteGlobalClusterResult = Static<typeof DeleteGlobalClusterResultSchema>

export const CertificateSchema = Type.Object(
  {
    CertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique key that identifies a certificate.</p> <p>Example: <code>rds-ca-2019</code> </p>',
        }),
      ]),
    ),
    CertificateType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '<p>The type of the certificate.</p> <p>Example: <code>CA</code> </p>',
        }),
      ]),
    ),
    Thumbprint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The thumbprint of the certificate.' }),
      ]),
    ),
    ValidFrom: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The starting date-time from which the certificate is valid.</p> <p>Example: <code>2019-07-31T17:57:09Z</code> </p>',
        }),
      ]),
    ),
    ValidTill: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The date-time after which the certificate is no longer valid.</p> <p>Example: <code>2024-07-31T17:57:09Z</code> </p>',
        }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the certificate.</p> <p>Example: <code>arn:aws:rds:us-east-1::cert:rds-ca-2019</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Certificate',
    description: 'A certificate authority (CA) certificate for an Amazon Web Services account.',
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateListSchema = Type.Array(Type.Intersect([CertificateSchema, Type.Any()]), {
  ref: 'CertificateList',
})

export type CertificateList = Static<typeof CertificateListSchema>

export const CertificateMessageSchema = Type.Object(
  {
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({ description: 'A list of certificates for this Amazon Web Services account.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided if the number of records retrieved is greater than <code>MaxRecords</code>. If this parameter is specified, the marker specifies the next record in the list. Including the value of <code>Marker</code> in the next call to <code>DescribeCertificates</code> results in the next page of certificates.',
        }),
      ]),
    ),
  },
  { ref: 'CertificateMessage' },
)

export type CertificateMessage = Static<typeof CertificateMessageSchema>

export const FilterValueListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'FilterValueList',
})

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the filter. Filter names are case sensitive.' }),
    ]),
    Values: Type.Intersect([
      FilterValueListSchema,
      Type.Any({ description: 'One or more filter values. Filter values are case sensitive.' }),
    ]),
  },
  {
    ref: 'Filter',
    description:
      '<p>A named set of filter values, used to return a more specific list of results. You can use a filter to match a set of resources by specific criteria, such as IDs.</p> <p>Wildcards are not supported in filters.</p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const CertificateNotFoundFaultSchema = Type.Any({ ref: 'CertificateNotFoundFault' })

export type CertificateNotFoundFault = Static<typeof CertificateNotFoundFaultSchema>

export const DBClusterParameterGroupListSchema = Type.Array(
  Type.Intersect([DBClusterParameterGroupSchema, Type.Any()]),
  { ref: 'DBClusterParameterGroupList' },
)

export type DBClusterParameterGroupList = Static<typeof DBClusterParameterGroupListSchema>

export const DBClusterParameterGroupsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBClusterParameterGroups: Type.Optional(
      Type.Intersect([
        DBClusterParameterGroupListSchema,
        Type.Any({ description: 'A list of cluster parameter groups.' }),
      ]),
    ),
  },
  {
    ref: 'DBClusterParameterGroupsMessage',
    description: 'Represents the output of <a>DBClusterParameterGroups</a>.',
  },
)

export type DBClusterParameterGroupsMessage = Static<typeof DBClusterParameterGroupsMessageSchema>

export const ApplyMethodSchema = Type.Union(
  [Type.Literal('immediate'), Type.Literal('pending-reboot')],
  { ref: 'ApplyMethod' },
)

export type ApplyMethod = Static<typeof ApplyMethodSchema>

export const ParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the name of the parameter.' }),
      ]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the value of the parameter.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides a description of the parameter.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the source of the parameter value.' }),
      ]),
    ),
    ApplyType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the engine-specific parameters type.' }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the valid data type for the parameter.' }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the valid range of values for the parameter.' }),
      ]),
    ),
    IsModifiable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
        }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The earliest engine version to which the parameter can apply.' }),
      ]),
    ),
    ApplyMethod: Type.Optional(
      Type.Intersect([
        ApplyMethodSchema,
        Type.Any({ description: 'Indicates when to apply parameter updates.' }),
      ]),
    ),
  },
  { ref: 'Parameter', description: 'Detailed information about an individual parameter.' },
)

export type Parameter = Static<typeof ParameterSchema>

export const ParametersListSchema = Type.Array(Type.Intersect([ParameterSchema, Type.Any()]), {
  ref: 'ParametersList',
})

export type ParametersList = Static<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'Provides a list of parameters for the cluster parameter group.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterParameterGroupDetails',
    description: 'Represents the output of <a>DBClusterParameterGroup</a>.',
  },
)

export type DBClusterParameterGroupDetails = Static<typeof DBClusterParameterGroupDetailsSchema>

export const AttributeValueListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AttributeValueList',
})

export type AttributeValueList = Static<typeof AttributeValueListSchema>

export const DBClusterSnapshotAttributeSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the manual cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual cluster snapshot.</p>',
        }),
      ]),
    ),
    AttributeValues: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>The values for the manual cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If a value of <code>all</code> is in the list, then the manual cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshotAttribute',
    description:
      '<p>Contains the name and values of a manual cluster snapshot attribute.</p> <p>Manual cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual cluster snapshot.</p>',
  },
)

export type DBClusterSnapshotAttribute = Static<typeof DBClusterSnapshotAttributeSchema>

export const DBClusterSnapshotAttributeListSchema = Type.Array(
  Type.Intersect([DBClusterSnapshotAttributeSchema, Type.Any()]),
  { ref: 'DBClusterSnapshotAttributeList' },
)

export type DBClusterSnapshotAttributeList = Static<typeof DBClusterSnapshotAttributeListSchema>

export const DBClusterSnapshotAttributesResultSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the cluster snapshot that the attributes apply to.',
        }),
      ]),
    ),
    DBClusterSnapshotAttributes: Type.Optional(
      Type.Intersect([
        DBClusterSnapshotAttributeListSchema,
        Type.Any({ description: 'The list of attributes and values for the cluster snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshotAttributesResult',
    description:
      'Detailed information about the attributes that are associated with a cluster snapshot.',
  },
)

export type DBClusterSnapshotAttributesResult = Static<
  typeof DBClusterSnapshotAttributesResultSchema
>

export const DescribeDBClusterSnapshotAttributesResultSchema = Type.Object(
  { DBClusterSnapshotAttributesResult: Type.Optional(DBClusterSnapshotAttributesResultSchema) },
  { ref: 'DescribeDBClusterSnapshotAttributesResult' },
)

export type DescribeDBClusterSnapshotAttributesResult = Static<
  typeof DescribeDBClusterSnapshotAttributesResultSchema
>

export const DBClusterSnapshotListSchema = Type.Array(
  Type.Intersect([DBClusterSnapshotSchema, Type.Any()]),
  { ref: 'DBClusterSnapshotList' },
)

export type DBClusterSnapshotList = Static<typeof DBClusterSnapshotListSchema>

export const DBClusterSnapshotMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBClusterSnapshots: Type.Optional(
      Type.Intersect([
        DBClusterSnapshotListSchema,
        Type.Any({ description: 'Provides a list of cluster snapshots.' }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshotMessage',
    description: 'Represents the output of <a>DescribeDBClusterSnapshots</a>.',
  },
)

export type DBClusterSnapshotMessage = Static<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = Type.Array(Type.Intersect([DBClusterSchema, Type.Any()]), {
  ref: 'DBClusterList',
})

export type DBClusterList = Static<typeof DBClusterListSchema>

export const DBClusterMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBClusters: Type.Optional(
      Type.Intersect([DBClusterListSchema, Type.Any({ description: 'A list of clusters.' })]),
    ),
  },
  { ref: 'DBClusterMessage', description: 'Represents the output of <a>DescribeDBClusters</a>.' },
)

export type DBClusterMessage = Static<typeof DBClusterMessageSchema>

export const UpgradeTargetSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the upgrade target database engine.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number of the upgrade target database engine.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the database engine that an instance can be upgraded to.',
        }),
      ]),
    ),
    AutoUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to <code>true</code>.',
        }),
      ]),
    ),
    IsMajorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether a database engine is upgraded to a major version.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpgradeTarget',
    description: 'The version of the database engine that an instance can be upgraded to.',
  },
)

export type UpgradeTarget = Static<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = Type.Array(
  Type.Intersect([UpgradeTargetSchema, Type.Any()]),
  { ref: 'ValidUpgradeTargetList' },
)

export type ValidUpgradeTargetList = Static<typeof ValidUpgradeTargetListSchema>

export const DBEngineVersionSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the database engine.' })]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number of the database engine.' }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the parameter group family for the database engine.',
        }),
      ]),
    ),
    DBEngineDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the database engine.' }),
      ]),
    ),
    DBEngineVersionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the database engine version.' }),
      ]),
    ),
    ValidUpgradeTarget: Type.Optional(
      Type.Intersect([
        ValidUpgradeTargetListSchema,
        Type.Any({
          description:
            'A list of engine versions that this database engine version can be upgraded to.',
        }),
      ]),
    ),
    ExportableLogTypes: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The types of logs that the database engine has available for export to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    SupportsLogExportsToCloudwatchLogs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether the engine version supports exporting the log types specified by <code>ExportableLogTypes</code> to CloudWatch Logs.',
        }),
      ]),
    ),
  },
  { ref: 'DBEngineVersion', description: ' Detailed information about an engine version. ' },
)

export type DBEngineVersion = Static<typeof DBEngineVersionSchema>

export const DBEngineVersionListSchema = Type.Array(
  Type.Intersect([DBEngineVersionSchema, Type.Any()]),
  { ref: 'DBEngineVersionList' },
)

export type DBEngineVersionList = Static<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBEngineVersions: Type.Optional(
      Type.Intersect([
        DBEngineVersionListSchema,
        Type.Any({ description: 'Detailed information about one or more engine versions.' }),
      ]),
    ),
  },
  {
    ref: 'DBEngineVersionMessage',
    description: 'Represents the output of <a>DescribeDBEngineVersions</a>.',
  },
)

export type DBEngineVersionMessage = Static<typeof DBEngineVersionMessageSchema>

export const DBInstanceListSchema = Type.Array(Type.Intersect([DBInstanceSchema, Type.Any()]), {
  ref: 'DBInstanceList',
})

export type DBInstanceList = Static<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBInstances: Type.Optional(
      Type.Intersect([
        DBInstanceListSchema,
        Type.Any({ description: 'Detailed information about one or more instances. ' }),
      ]),
    ),
  },
  { ref: 'DBInstanceMessage', description: 'Represents the output of <a>DescribeDBInstances</a>.' },
)

export type DBInstanceMessage = Static<typeof DBInstanceMessageSchema>

export const DBSubnetGroupsSchema = Type.Array(Type.Intersect([DBSubnetGroupSchema, Type.Any()]), {
  ref: 'DBSubnetGroups',
})

export type DBSubnetGroups = Static<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBSubnetGroups: Type.Optional(
      Type.Intersect([
        DBSubnetGroupsSchema,
        Type.Any({ description: 'Detailed information about one or more subnet groups.' }),
      ]),
    ),
  },
  {
    ref: 'DBSubnetGroupMessage',
    description: 'Represents the output of <a>DescribeDBSubnetGroups</a>.',
  },
)

export type DBSubnetGroupMessage = Static<typeof DBSubnetGroupMessageSchema>

export const EngineDefaultsSchema = Type.Object(
  {
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cluster parameter group family to return the engine parameter information for.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'The parameters of a particular cluster parameter group family.' }),
      ]),
    ),
  },
  {
    ref: 'EngineDefaults',
    description:
      'Contains the result of a successful invocation of the <code>DescribeEngineDefaultClusterParameters</code> operation. ',
  },
)

export type EngineDefaults = Static<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = Type.Object(
  { EngineDefaults: Type.Optional(EngineDefaultsSchema) },
  { ref: 'DescribeEngineDefaultClusterParametersResult' },
)

export type DescribeEngineDefaultClusterParametersResult = Static<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const EventCategoriesMapSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source type that the returned categories belong to.' }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'The event categories for the specified source type.' }),
      ]),
    ),
  },
  {
    ref: 'EventCategoriesMap',
    description: 'An event source type, accompanied by one or more event category names.',
  },
)

export type EventCategoriesMap = Static<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = Type.Array(
  Type.Intersect([EventCategoriesMapSchema, Type.Any()]),
  { ref: 'EventCategoriesMapList' },
)

export type EventCategoriesMapList = Static<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = Type.Object(
  {
    EventCategoriesMapList: Type.Optional(
      Type.Intersect([
        EventCategoriesMapListSchema,
        Type.Any({ description: 'A list of event category maps.' }),
      ]),
    ),
  },
  {
    ref: 'EventCategoriesMessage',
    description: 'Represents the output of <a>DescribeEventCategories</a>.',
  },
)

export type EventCategoriesMessage = Static<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = Type.Array(
  Type.Intersect([EventSubscriptionSchema, Type.Any()]),
  { ref: 'EventSubscriptionsList' },
)

export type EventSubscriptionsList = Static<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    EventSubscriptionsList: Type.Optional(
      Type.Intersect([
        EventSubscriptionsListSchema,
        Type.Any({ description: 'A list of event subscriptions.' }),
      ]),
    ),
  },
  {
    ref: 'EventSubscriptionsMessage',
    description: 'Represents the output of <a>DescribeEventSubscriptions</a>.',
  },
)

export type EventSubscriptionsMessage = Static<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('db-instance'),
    Type.Literal('db-parameter-group'),
    Type.Literal('db-security-group'),
    Type.Literal('db-snapshot'),
    Type.Literal('db-cluster'),
    Type.Literal('db-cluster-snapshot'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const EventSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the identifier for the source of the event.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({ description: 'Specifies the source type for this event.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Provides the text of this event.' })]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'Specifies the category for the event.' }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Specifies the date and time of the event.' }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the event.' }),
      ]),
    ),
  },
  { ref: 'Event', description: 'Detailed information about an event.' },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(Type.Intersect([EventSchema, Type.Any()]), {
  ref: 'EventList',
})

export type EventList = Static<typeof EventListSchema>

export const EventsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'Detailed information about one or more events. ' }),
      ]),
    ),
  },
  { ref: 'EventsMessage', description: 'Represents the output of <a>DescribeEvents</a>.' },
)

export type EventsMessage = Static<typeof EventsMessageSchema>

export const GlobalClusterListSchema = Type.Array(
  Type.Intersect([GlobalClusterSchema, Type.Any()]),
  { ref: 'GlobalClusterList' },
)

export type GlobalClusterList = Static<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = Type.Object(
  {
    Marker: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })])),
    GlobalClusters: Type.Optional(
      Type.Intersect([GlobalClusterListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'GlobalClustersMessage' },
)

export type GlobalClustersMessage = Static<typeof GlobalClustersMessageSchema>

export const AvailabilityZoneListSchema = Type.Array(
  Type.Intersect([AvailabilityZoneSchema, Type.Any()]),
  { ref: 'AvailabilityZoneList' },
)

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const OrderableDBInstanceOptionSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The engine type of an instance.' })]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The engine version of an instance.' }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The instance class for an instance.' }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The license model for an instance.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({ description: 'A list of Availability Zones for an instance.' }),
      ]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether an instance is in a virtual private cloud (VPC).',
        }),
      ]),
    ),
  },
  {
    ref: 'OrderableDBInstanceOption',
    description: 'The options that are available for an instance.',
  },
)

export type OrderableDBInstanceOption = Static<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = Type.Array(
  Type.Intersect([OrderableDBInstanceOptionSchema, Type.Any()]),
  { ref: 'OrderableDBInstanceOptionsList' },
)

export type OrderableDBInstanceOptionsList = Static<typeof OrderableDBInstanceOptionsListSchema>

export const OrderableDBInstanceOptionsMessageSchema = Type.Object(
  {
    OrderableDBInstanceOptions: Type.Optional(
      Type.Intersect([
        OrderableDBInstanceOptionsListSchema,
        Type.Any({
          description: 'The options that are available for a particular orderable instance.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrderableDBInstanceOptionsMessage',
    description: 'Represents the output of <a>DescribeOrderableDBInstanceOptions</a>.',
  },
)

export type OrderableDBInstanceOptionsMessage = Static<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = Type.Array(
  Type.Intersect([ResourcePendingMaintenanceActionsSchema, Type.Any()]),
  { ref: 'PendingMaintenanceActions' },
)

export type PendingMaintenanceActions = Static<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = Type.Object(
  {
    PendingMaintenanceActions: Type.Optional(
      Type.Intersect([
        PendingMaintenanceActionsSchema,
        Type.Any({ description: 'The maintenance actions to be applied.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingMaintenanceActionsMessage',
    description: 'Represents the output of <a>DescribePendingMaintenanceActions</a>.',
  },
)

export type PendingMaintenanceActionsMessage = Static<typeof PendingMaintenanceActionsMessageSchema>

export const FailoverDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'FailoverDBClusterResult' },
)

export type FailoverDBClusterResult = Static<typeof FailoverDBClusterResultSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const TagListMessageSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of one or more tags.' })]),
    ),
  },
  { ref: 'TagListMessage', description: 'Represents the output of <a>ListTagsForResource</a>.' },
)

export type TagListMessage = Static<typeof TagListMessageSchema>

export const ModifyDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'ModifyDBClusterResult' },
)

export type ModifyDBClusterResult = Static<typeof ModifyDBClusterResultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = Type.Any({
  ref: 'InvalidDBSecurityGroupStateFault',
})

export type InvalidDBSecurityGroupStateFault = Static<typeof InvalidDBSecurityGroupStateFaultSchema>

export const DBClusterParameterGroupNameMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterParameterGroupNameMessage',
    description: 'Contains the name of a cluster parameter group.',
  },
)

export type DBClusterParameterGroupNameMessage = Static<
  typeof DBClusterParameterGroupNameMessageSchema
>

export const ModifyDBClusterSnapshotAttributeResultSchema = Type.Object(
  { DBClusterSnapshotAttributesResult: Type.Optional(DBClusterSnapshotAttributesResultSchema) },
  { ref: 'ModifyDBClusterSnapshotAttributeResult' },
)

export type ModifyDBClusterSnapshotAttributeResult = Static<
  typeof ModifyDBClusterSnapshotAttributeResultSchema
>

export const SharedSnapshotQuotaExceededFaultSchema = Type.Any({
  ref: 'SharedSnapshotQuotaExceededFault',
})

export type SharedSnapshotQuotaExceededFault = Static<typeof SharedSnapshotQuotaExceededFaultSchema>

export const ModifyDBInstanceResultSchema = Type.Object(
  { DBInstance: Type.Optional(DBInstanceSchema) },
  { ref: 'ModifyDBInstanceResult' },
)

export type ModifyDBInstanceResult = Static<typeof ModifyDBInstanceResultSchema>

export const DBUpgradeDependencyFailureFaultSchema = Type.Any({
  ref: 'DBUpgradeDependencyFailureFault',
})

export type DBUpgradeDependencyFailureFault = Static<typeof DBUpgradeDependencyFailureFaultSchema>

export const ModifyDBSubnetGroupResultSchema = Type.Object(
  { DBSubnetGroup: Type.Optional(DBSubnetGroupSchema) },
  { ref: 'ModifyDBSubnetGroupResult' },
)

export type ModifyDBSubnetGroupResult = Static<typeof ModifyDBSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = Type.Any({ ref: 'SubnetAlreadyInUse' })

export type SubnetAlreadyInUse = Static<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'ModifyEventSubscriptionResult' },
)

export type ModifyEventSubscriptionResult = Static<typeof ModifyEventSubscriptionResultSchema>

export const ModifyGlobalClusterResultSchema = Type.Object(
  { GlobalCluster: Type.Optional(GlobalClusterSchema) },
  { ref: 'ModifyGlobalClusterResult' },
)

export type ModifyGlobalClusterResult = Static<typeof ModifyGlobalClusterResultSchema>

export const RebootDBInstanceResultSchema = Type.Object(
  { DBInstance: Type.Optional(DBInstanceSchema) },
  { ref: 'RebootDBInstanceResult' },
)

export type RebootDBInstanceResult = Static<typeof RebootDBInstanceResultSchema>

export const RemoveFromGlobalClusterResultSchema = Type.Object(
  { GlobalCluster: Type.Optional(GlobalClusterSchema) },
  { ref: 'RemoveFromGlobalClusterResult' },
)

export type RemoveFromGlobalClusterResult = Static<typeof RemoveFromGlobalClusterResultSchema>

export const RemoveSourceIdentifierFromSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'RemoveSourceIdentifierFromSubscriptionResult' },
)

export type RemoveSourceIdentifierFromSubscriptionResult = Static<
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema
>

export const RestoreDBClusterFromSnapshotResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'RestoreDBClusterFromSnapshotResult' },
)

export type RestoreDBClusterFromSnapshotResult = Static<
  typeof RestoreDBClusterFromSnapshotResultSchema
>

export const InsufficientDBClusterCapacityFaultSchema = Type.Any({
  ref: 'InsufficientDBClusterCapacityFault',
})

export type InsufficientDBClusterCapacityFault = Static<
  typeof InsufficientDBClusterCapacityFaultSchema
>

export const InvalidDBSnapshotStateFaultSchema = Type.Any({ ref: 'InvalidDBSnapshotStateFault' })

export type InvalidDBSnapshotStateFault = Static<typeof InvalidDBSnapshotStateFaultSchema>

export const InvalidRestoreFaultSchema = Type.Any({ ref: 'InvalidRestoreFault' })

export type InvalidRestoreFault = Static<typeof InvalidRestoreFaultSchema>

export const RestoreDBClusterToPointInTimeResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'RestoreDBClusterToPointInTimeResult' },
)

export type RestoreDBClusterToPointInTimeResult = Static<
  typeof RestoreDBClusterToPointInTimeResultSchema
>

export const StartDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'StartDBClusterResult' },
)

export type StartDBClusterResult = Static<typeof StartDBClusterResultSchema>

export const StopDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'StopDBClusterResult' },
)

export type StopDBClusterResult = Static<typeof StopDBClusterResultSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Amazon DocumentDB event notification subscription that you want to add a source identifier to.',
      }),
    ]),
    SourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the event source to be added:</p> <ul> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'AddSourceIdentifierToSubscriptionMessage',
    description: 'Represents the input to <a>AddSourceIdentifierToSubscription</a>. ',
  },
)

export type AddSourceIdentifierToSubscriptionMessage = Static<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon DocumentDB resource that the tags are added to. This value is an Amazon Resource Name .',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to be assigned to the Amazon DocumentDB resource.' }),
    ]),
  },
  {
    ref: 'AddTagsToResourceMessage',
    description: 'Represents the input to <a>AddTagsToResource</a>. ',
  },
)

export type AddTagsToResourceMessage = Static<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = Type.Object(
  {
    ResourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to.',
      }),
    ]),
    ApplyAction: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code> </p>',
      }),
    ]),
    OptInType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A value that specifies the type of opt-in request or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource. </p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'ApplyPendingMaintenanceActionMessage',
    description: 'Represents the input to <a>ApplyPendingMaintenanceAction</a>. ',
  },
)

export type ApplyPendingMaintenanceActionMessage = Static<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const CloudwatchLogsExportConfigurationSchema = Type.Object(
  {
    EnableLogTypes: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({ description: 'The list of log types to enable.' }),
      ]),
    ),
    DisableLogTypes: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({ description: 'The list of log types to disable.' }),
      ]),
    ),
  },
  {
    ref: 'CloudwatchLogsExportConfiguration',
    description:
      '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
  },
)

export type CloudwatchLogsExportConfiguration = Static<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = Type.Object(
  {
    SourceDBClusterParameterGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier or Amazon Resource Name (ARN) for the source cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid cluster parameter group.</p> </li> <li> <p>If the source cluster parameter group is in the same Amazon Web Services Region as the copy, specify a valid parameter group identifier; for example, <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source parameter group is in a different Amazon Web Services Region than the copy, specify a valid cluster parameter group ARN; for example, <code>arn:aws:rds:us-east-1:123456789012:sample-cluster:sample-parameter-group</code>.</p> </li> </ul>',
      }),
    ]),
    TargetDBClusterParameterGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the copied cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
      }),
    ]),
    TargetDBClusterParameterGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the copied cluster parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags that are to be assigned to the parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'CopyDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>CopyDBClusterParameterGroup</a>. ',
  },
)

export type CopyDBClusterParameterGroupMessage = Static<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = Type.Object(
  {
    SourceDBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster snapshot to copy. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the <i>available</i> state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid cluster snapshot ARN.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
      }),
    ]),
    TargetDBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the new cluster snapshot to create from the source cluster snapshot. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The KMS key ID for an encrypted cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. </p> <p>If you copy an encrypted cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the cluster snapshot is encrypted with the same KMS key as the source cluster snapshot.</p> <p>If you copy an encrypted cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted cluster snapshot to another Amazon Web Services Region, set <code>KmsKeyId</code> to the KMS key ID that you want to use to encrypt the copy of the cluster snapshot in the destination Region. KMS encryption keys are specific to the Amazon Web Services Region that they are created in, and you can't use encryption keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
        }),
      ]),
    ),
    PreSignedUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The URL that contains a Signature Version 4 signed request for the<code>CopyDBClusterSnapshot</code> API action in the Amazon Web Services Region that contains the source cluster snapshot to copy. You must use the <code>PreSignedUrl</code> parameter when copying a cluster snapshot from another Amazon Web Services Region.</p> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a pre-signed URL that is a valid request for the operation that can be executed in the source Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API action that can be executed in the source Amazon Web Services Region that contains the cluster snapshot to be copied. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>SourceRegion</code> - The ID of the region that contains the snapshot to be copied.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The identifier for the the encrypted cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted cluster snapshot from the us-east-1 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks something like the following: <code>arn:aws:rds:us-east-1:12345678012:sample-cluster:sample-cluster-snapshot</code>.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new cluster snapshot to be created. This parameter isn't case sensitive.</p> </li> </ul>",
        }),
      ]),
    ),
    CopyTags: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise <code>false</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the cluster snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'CopyDBClusterSnapshotMessage',
    description: 'Represents the input to <a>CopyDBClusterSnapshot</a>. ',
  },
)

export type CopyDBClusterSnapshotMessage = Static<typeof CopyDBClusterSnapshotMessageSchema>

export const VpcSecurityGroupIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'VpcSecurityGroupIdList',
})

export type VpcSecurityGroupIdList = Static<typeof VpcSecurityGroupIdListSchema>

export const CreateDBClusterMessageSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens. </p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
      }),
    ]),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster parameter group to associate with this cluster.',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description: 'A list of EC2 VPC security groups to associate with this cluster. ',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A subnet group to associate with this cluster.</p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the database engine to be used for this cluster.</p> <p>Valid values: <code>docdb</code> </p>',
      }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the database engine to use. The <code>--engine-version</code> will default to the latest major engine version. For production workloads, we recommend explicitly declaring this parameter with the intended major engine version.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The port number on which the instances in the cluster accept connections.',
        }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the master user for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 63 letters or numbers.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot be a reserved word for the chosen database engine. </p> </li> </ul>',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window. </p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the cluster.' }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Specifies whether the cluster is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a cluster using the same Amazon Web Services account that owns the KMS encryption key that is used to encrypt the new cluster, you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>: </p> <ul> <li> <p>If the <code>StorageEncrypted</code> parameter is <code>true</code>, Amazon DocumentDB uses your default encryption key. </p> </li> </ul> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Regions.</p>',
        }),
      ]),
    ),
    PreSignedUrl: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not currently supported. ' })]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/event-auditing.html"> Auditing Amazon DocumentDB Events</a> and <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/profiling.html"> Profiling Amazon DocumentDB Operations</a>. ',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
        }),
      ]),
    ),
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({ description: 'The cluster identifier of the new global cluster.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDBClusterMessage',
    description: 'Represents the input to <a>CreateDBCluster</a>. ',
  },
)

export type CreateDBClusterMessage = Static<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      }),
    ]),
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The cluster parameter group family name.' }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the cluster parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the cluster parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDBClusterParameterGroupMessage',
    description: 'Represents the input of <a>CreateDBClusterParameterGroup</a>.',
  },
)

export type CreateDBClusterParameterGroupMessage = Static<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens. </p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
      }),
    ]),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster to create a snapshot for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul> <p>Example: <code>my-cluster</code> </p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the cluster snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDBClusterSnapshotMessage',
    description: 'Represents the input of <a>CreateDBClusterSnapshot</a>.',
  },
)

export type CreateDBClusterSnapshotMessage = Static<typeof CreateDBClusterSnapshotMessageSchema>

export const CreateDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
      }),
    ]),
    DBInstanceClass: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The compute and memory capacity of the instance; for example, <code>db.r5.large</code>. ',
      }),
    ]),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the database engine to be used for this instance.</p> <p>Valid value: <code>docdb</code> </p>',
      }),
    ]),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The Amazon EC2 Availability Zone that the instance is created in. </p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to be assigned to the instance. You can assign up to 10 tags to an instance.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the cluster that the instance will belong to.' }),
    ]),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
        }),
      ]),
    ),
    EnablePerformanceInsights: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
        }),
      ]),
    ),
    PerformanceInsightsKMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDBInstanceMessage',
    description: 'Represents the input to <a>CreateDBInstance</a>.',
  },
)

export type CreateDBInstanceMessage = Static<typeof CreateDBInstanceMessageSchema>

export const SubnetIdentifierListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SubnetIdentifierList',
})

export type SubnetIdentifierList = Static<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
      }),
    ]),
    DBSubnetGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the subnet group.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'The Amazon EC2 subnet IDs for the subnet group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the subnet group.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDBSubnetGroupMessage',
    description: 'Represents the input to <a>CreateDBSubnetGroup</a>.',
  },
)

export type CreateDBSubnetGroupMessage = Static<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the subscription.</p> <p>Constraints: The name must be fewer than 255 characters.</p>',
      }),
    ]),
    SnsTopicArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. Amazon SNS creates the ARN when you create a topic and subscribe to it.',
      }),
    ]),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, you would set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-cluster</code>, <code>db-parameter-group</code>, <code>db-security-group</code>, <code>db-cluster-snapshot</code> </p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            ' A list of event categories for a <code>SourceType</code> that you want to subscribe to. ',
        }),
      ]),
    ),
    SourceIds: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is an instance, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is a security group, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a parameter group, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is a snapshot, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> </ul>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' A Boolean value; set to <code>true</code> to activate the subscription, set to <code>false</code> to create the subscription but not active it. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the event subscription.' }),
      ]),
    ),
  },
  {
    ref: 'CreateEventSubscriptionMessage',
    description: 'Represents the input to <a>CreateEventSubscription</a>.',
  },
)

export type CreateEventSubscriptionMessage = Static<typeof CreateEventSubscriptionMessageSchema>

export const CreateGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({ description: 'The cluster identifier of the new global cluster.' }),
    ]),
    SourceDBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) to use as the primary cluster of the global cluster. This parameter is optional.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the database engine to be used for this cluster.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The engine version of the global cluster.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "The deletion protection setting for the new global cluster. The global cluster can't be deleted when deletion protection is enabled. ",
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon DocumentDB will not create a database in the global cluster you are creating.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'The storage encryption setting for the new global cluster. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateGlobalClusterMessage',
    description: 'Represents the input to <a>CreateGlobalCluster</a>.',
  },
)

export type CreateGlobalClusterMessage = Static<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The cluster identifier for the cluster to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
      }),
    ]),
    SkipFinalSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> Determines whether a final cluster snapshot is created before the cluster is deleted. If <code>true</code> is specified, no cluster snapshot is created. If <code>false</code> is specified, a cluster snapshot is created before the DB cluster is deleted. </p> <note> <p>If <code>SkipFinalSnapshot</code> is <code>false</code>, you must specify a <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    FinalDBSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The cluster snapshot identifier of the new cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>. </p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to <code>true</code> results in an error. </p> </note> <p>Constraints:</p> <ul> <li> <p>Must be from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDBClusterMessage', description: 'Represents the input to <a>DeleteDBCluster</a>.' },
)

export type DeleteDBClusterMessage = Static<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>You can't delete a default cluster parameter group.</p> </li> <li> <p>Cannot be associated with any clusters.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'DeleteDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>DeleteDBClusterParameterGroup</a>.',
  },
)

export type DeleteDBClusterParameterGroupMessage = Static<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing cluster snapshot in the <code>available</code> state.</p>',
      }),
    ]),
  },
  {
    ref: 'DeleteDBClusterSnapshotMessage',
    description: 'Represents the input to <a>DeleteDBClusterSnapshot</a>.',
  },
)

export type DeleteDBClusterSnapshotMessage = Static<typeof DeleteDBClusterSnapshotMessageSchema>

export const DeleteDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The instance identifier for the instance to be deleted. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing instance.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'DeleteDBInstanceMessage',
    description: 'Represents the input to <a>DeleteDBInstance</a>.',
  },
)

export type DeleteDBInstanceMessage = Static<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
    ]),
  },
  {
    ref: 'DeleteDBSubnetGroupMessage',
    description: 'Represents the input to <a>DeleteDBSubnetGroup</a>.',
  },
)

export type DeleteDBSubnetGroupMessage = Static<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Amazon DocumentDB event notification subscription that you want to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteEventSubscriptionMessage',
    description: 'Represents the input to <a>DeleteEventSubscription</a>.',
  },
)

export type DeleteEventSubscriptionMessage = Static<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({ description: 'The cluster identifier of the global cluster being deleted.' }),
    ]),
  },
  {
    ref: 'DeleteGlobalClusterMessage',
    description: 'Represents the input to <a>DeleteGlobalCluster</a>.',
  },
)

export type DeleteGlobalClusterMessage = Static<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = Type.Array(Type.Intersect([FilterSchema, Type.Any()]), {
  ref: 'FilterList',
})

export type FilterList = Static<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = Type.Object(
  {
    CertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The user-supplied certificate identifier. If this parameter is specified, information for only the specified certificate is returned. If this parameter is omitted, a list of up to <code>MaxRecords</code> certificates is returned. This parameter is not case sensitive.</p> <p>Constraints</p> <ul> <li> <p>Must match an existing <code>CertificateIdentifier</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Minimum: 20</p> </li> <li> <p>Maximum: 100</p> </li> </ul>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCertificatesMessage' },
)

export type DescribeCertificatesMessage = Static<typeof DescribeCertificatesMessageSchema>

export const DescribeDBClusterParameterGroupsMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBClusterParameterGroupsMessage',
    description: 'Represents the input to <a>DescribeDBClusterParameterGroups</a>.',
  },
)

export type DescribeDBClusterParameterGroupsMessage = Static<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of a specific cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the name of an existing <code>DBClusterParameterGroup</code>.</p> </li> </ul>',
      }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>. ',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBClusterParametersMessage',
    description: 'Represents the input to <a>DescribeDBClusterParameters</a>.',
  },
)

export type DescribeDBClusterParametersMessage = Static<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier for the cluster snapshot to describe the attributes for.',
      }),
    ]),
  },
  {
    ref: 'DescribeDBClusterSnapshotAttributesMessage',
    description: 'Represents the input to <a>DescribeDBClusterSnapshotAttributes</a>.',
  },
)

export type DescribeDBClusterSnapshotAttributesMessage = Static<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The ID of the cluster to retrieve the list of cluster snapshots for. This parameter can't be used with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case sensitive. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    DBClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A specific cluster snapshot identifier to describe. This parameter can't be used with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBClusterSnapshot</code>.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all cluster snapshots that Amazon DocumentDB has automatically created for your Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all cluster snapshots that you have manually created for your Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual cluster snapshots that have been shared to your Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual cluster snapshots are returned. You can include shared cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public cluster snapshots with these results by setting the<code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    IncludeShared: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to include shared manual cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore, and otherwise <code>false</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludePublic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to include manual cluster snapshots that are public and can be copied or restored by any Amazon Web Services account, and otherwise <code>false</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBClusterSnapshotsMessage',
    description: 'Represents the input to <a>DescribeDBClusterSnapshots</a>.',
  },
)

export type DescribeDBClusterSnapshotsMessage = Static<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The user-provided cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBClusterIdentifier</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list only includes information about the clusters identified by these ARNs.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBClustersMessage',
    description: 'Represents the input to <a>DescribeDBClusters</a>.',
  },
)

export type DescribeDBClustersMessage = Static<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database engine to return.' })]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The database engine version to return.</p> <p>Example: <code>3.6.0</code> </p>',
        }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match an existing <code>DBParameterGroupFamily</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DefaultOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates that only the default version of the specified engine or engine and major version combination is returned.',
        }),
      ]),
    ),
    ListSupportedCharacterSets: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version. ',
        }),
      ]),
    ),
    ListSupportedTimezones: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBEngineVersionsMessage',
    description: 'Represents the input to <a>DescribeDBEngineVersions</a>.',
  },
)

export type DescribeDBEngineVersionsMessage = Static<typeof DescribeDBEngineVersionsMessageSchema>

export const DescribeDBInstancesMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The user-provided instance identifier. If this parameter is specified, information from only the specific instance is returned. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If provided, must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only the information about the instances that are associated with the clusters that are identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only the information about the instances that are identified by these ARNs.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBInstancesMessage',
    description: 'Represents the input to <a>DescribeDBInstances</a>.',
  },
)

export type DescribeDBInstancesMessage = Static<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the subnet group to return details for.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDBSubnetGroupsMessage',
    description: 'Represents the input to <a>DescribeDBSubnetGroups</a>.',
  },
)

export type DescribeDBSubnetGroupsMessage = Static<typeof DescribeDBSubnetGroupsMessageSchema>

export const DescribeEngineDefaultClusterParametersMessageSchema = Type.Object(
  {
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the cluster parameter group family to return the engine parameter information for.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEngineDefaultClusterParametersMessage',
    description: 'Represents the input to <a>DescribeEngineDefaultClusterParameters</a>.',
  },
)

export type DescribeEngineDefaultClusterParametersMessage = Static<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that is generating the events.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEventCategoriesMessage',
    description: 'Represents the input to <a>DescribeEventCategories</a>.',
  },
)

export type DescribeEventCategoriesMessage = Static<typeof DescribeEventCategoriesMessageSchema>

export const DescribeEventSubscriptionsMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon DocumentDB event notification subscription that you want to describe.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEventSubscriptionsMessage',
    description: 'Represents the input to <a>DescribeEventSubscriptions</a>.',
  },
)

export type DescribeEventSubscriptionsMessage = Static<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is provided, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, a <code>DBInstanceIdentifier</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be provided.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be provided.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The event source to retrieve events for. If no value is specified, all events are returned.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. </p> <p>Example: 2009-07-08T18:00Z</p>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: '<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            'A list of event categories that trigger notifications for an event notification subscription.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsMessage', description: 'Represents the input to <a>DescribeEvents</a>.' },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            "The user-supplied cluster identifier. If this parameter is specified, information from only the specific cluster is returned. This parameter isn't case-sensitive.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more global DB clusters to describe.</p> <p>Supported filters: <code>db-cluster-id</code> accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list will only include information about the clusters identified by these ARNs.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGlobalClustersMessage' },
)

export type DescribeGlobalClustersMessage = Static<typeof DescribeGlobalClustersMessageSchema>

export const DescribeOrderableDBInstanceOptionsMessageSchema = Type.Object(
  {
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the engine to retrieve instance options for.' }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The engine version filter value. Specify this parameter to show only the available offerings that match the specified engine version.',
        }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The instance class filter value. Specify this parameter to show only the available offerings that match the specified instance class.',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The license model filter value. Specify this parameter to show only the available offerings that match the specified license model.',
        }),
      ]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The virtual private cloud (VPC) filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOrderableDBInstanceOptionsMessage',
    description: 'Represents the input to <a>DescribeOrderableDBInstanceOptions</a>.',
  },
)

export type DescribeOrderableDBInstanceOptionsMessage = Static<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = Type.Object(
  {
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of a resource to return pending maintenance actions for.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts cluster identifiers and cluster Amazon Resource Names (ARNs). The results list includes only pending maintenance actions for the clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts instance identifiers and instance ARNs. The results list includes only pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token (marker) is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribePendingMaintenanceActionsMessage',
    description: 'Represents the input to <a>DescribePendingMaintenanceActions</a>.',
  },
)

export type DescribePendingMaintenanceActionsMessage = Static<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const FailoverDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A cluster identifier to force a failover for. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    TargetDBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Amazon DocumentDB replica in the cluster. For example, <code>mydbcluster-replica1</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FailoverDBClusterMessage',
    description: 'Represents the input to <a>FailoverDBCluster</a>.',
  },
)

export type FailoverDBClusterMessage = Static<typeof FailoverDBClusterMessageSchema>

export const KeyListSchema = Type.Array(StringSchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon DocumentDB resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceMessage',
    description: 'Represents the input to <a>ListTagsForResource</a>.',
  },
)

export type ListTagsForResourceMessage = Static<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The cluster identifier for the cluster that is being modified. This parameter is not case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
      }),
    ]),
    NewDBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new cluster identifier for the cluster when renaming a cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A value that specifies whether the changes in this request and any pending changes are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the cluster. If this parameter is set to <code>false</code>, changes to the cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter affects only the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values. If you set this parameter value to <code>false</code>, the changes to the <code>NewDBClusterIdentifier</code> and <code>MasterUserPassword</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
        }),
      ]),
    ),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster parameter group to use for the cluster.',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            'A list of virtual private cloud (VPC) security groups that the cluster will belong to.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The same port as the original cluster.</p>',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The password for the master database user. This password can contain any printable ASCII character except forward slash (/), double quote ("), or the "at" symbol (@).</p> <p>Constraints: Must contain from 8 to 100 characters.</p>',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    CloudwatchLogsExportConfiguration: Type.Optional(
      Type.Intersect([
        CloudwatchLogsExportConfigurationSchema,
        Type.Any({
          description:
            'The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster. The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the database engine to which you want to upgrade. Modifying engine version is not supported on Amazon DocumentDB.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyDBClusterMessage', description: 'Represents the input to <a>ModifyDBCluster</a>.' },
)

export type ModifyDBClusterMessage = Static<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster parameter group to modify.' }),
    ]),
    Parameters: Type.Intersect([
      ParametersListSchema,
      Type.Any({ description: 'A list of parameters in the cluster parameter group to modify.' }),
    ]),
  },
  {
    ref: 'ModifyDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>ModifyDBClusterParameterGroup</a>.',
  },
)

export type ModifyDBClusterParameterGroupMessage = Static<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier for the cluster snapshot to modify the attributes for.',
      }),
    ]),
    AttributeName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this value to <code>restore</code>.</p>',
      }),
    ]),
    ValuesToAdd: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            "<p>A list of cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account IDs. To make the manual cluster snapshot restorable by any Amazon Web Services account, set it to <code>all</code>. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want to be available to all Amazon Web Services accounts.</p>",
        }),
      ]),
    ),
    ValuesToRemove: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>A list of cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual cluster snapshot, set this list to include one or more Amazon Web Services account identifiers. To remove authorization for any Amazon Web Services account to copy or restore the cluster snapshot, set it to <code>all</code> . If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual cluster snapshot.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyDBClusterSnapshotAttributeMessage',
    description: 'Represents the input to <a>ModifyDBClusterSnapshotAttribute</a>.',
  },
)

export type ModifyDBClusterSnapshotAttributeMessage = Static<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
      }),
    ]),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new compute and memory capacity of the instance; for example, <code>db.r5.large</code>. Not all instance classes are available in all Amazon Web Services Regions. </p> <p>If you modify the instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request. </p> <p>Default: Uses existing setting.</p>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the instance. </p> <p> If this parameter is set to <code>false</code>, changes to the instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next reboot.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, changing this parameter causes a reboot of the instance. If you are moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Must be at least 30 minutes.</p>",
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'This parameter does not apply to Amazon DocumentDB. Amazon DocumentDB does not perform minor version upgrades regardless of the value set.',
        }),
      ]),
    ),
    NewDBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The new instance identifier for the instance when renaming an instance. When you change the instance identifier, an instance reboot occurs immediately if you set <code>Apply Immediately</code> to <code>true</code>. It occurs during the next maintenance window if you set <code>Apply Immediately</code> to <code>false</code>. This value is stored as a lowercase string. </p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        }),
      ]),
    ),
    CACertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Indicates the certificate that needs to be associated with the instance.',
        }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the order in which an Amazon DocumentDB replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid values: 0-15</p>',
        }),
      ]),
    ),
    EnablePerformanceInsights: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether to enable Performance Insights for the DB Instance. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/performance-insights.html">Using Amazon Performance Insights</a>.',
        }),
      ]),
    ),
    PerformanceInsightsKMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier for encryption of Performance Insights data.</p> <p>The KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for PerformanceInsightsKMSKeyId, then Amazon DocumentDB uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services region.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyDBInstanceMessage',
    description: 'Represents the input to <a>ModifyDBInstance</a>.',
  },
)

export type ModifyDBInstanceMessage = Static<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name for the subnet group. This value is stored as a lowercase string. You can't modify the default subnet group. </p> <p>Constraints: Must match the name of an existing <code>DBSubnetGroup</code>. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
    ]),
    DBSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for the subnet group.' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'The Amazon EC2 subnet IDs for the subnet group.' }),
    ]),
  },
  {
    ref: 'ModifyDBSubnetGroupMessage',
    description: 'Represents the input to <a>ModifyDBSubnetGroup</a>.',
  },
)

export type ModifyDBSubnetGroupMessage = Static<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the Amazon DocumentDB event notification subscription.',
      }),
    ]),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by an instance, set this parameter to <code>db-instance</code>. If this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code>, <code>db-parameter-group</code>, <code>db-security-group</code> </p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            ' A list of event categories for a <code>SourceType</code> that you want to subscribe to.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: ' A Boolean value; set to <code>true</code> to activate the subscription. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyEventSubscriptionMessage',
    description: 'Represents the input to <a>ModifyEventSubscription</a>.',
  },
)

export type ModifyEventSubscriptionMessage = Static<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description:
          "<p>The identifier for the global cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global cluster.</p> </li> </ul>",
      }),
    ]),
    NewGlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            "<p>The new identifier for a global cluster when you modify a global cluster. This value is stored as a lowercase string.</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> <p>The first character must be a letter</p> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Indicates if the global cluster has deletion protection enabled. The global cluster can't be deleted when deletion protection is enabled. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyGlobalClusterMessage',
    description: 'Represents the input to <a>ModifyGlobalCluster</a>.',
  },
)

export type ModifyGlobalClusterMessage = Static<typeof ModifyGlobalClusterMessageSchema>

export const RebootDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBInstance</code>.</p> </li> </ul>',
      }),
    ]),
    ForceFailover: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p> When <code>true</code>, the reboot is conducted through a Multi-AZ failover. </p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for Multi-AZ.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'RebootDBInstanceMessage',
    description: 'Represents the input to <a>RebootDBInstance</a>.',
  },
)

export type RebootDBInstanceMessage = Static<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description: 'The cluster identifier to detach from the Amazon DocumentDB global cluster. ',
      }),
    ]),
    DbClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Amazon DocumentDB global cluster. ',
      }),
    ]),
  },
  {
    ref: 'RemoveFromGlobalClusterMessage',
    description: 'Represents the input to <a>RemoveFromGlobalCluster</a>.',
  },
)

export type RemoveFromGlobalClusterMessage = Static<typeof RemoveFromGlobalClusterMessageSchema>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Amazon DocumentDB event notification subscription that you want to remove a source identifier from.',
      }),
    ]),
    SourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The source identifier to be removed from the subscription, such as the instance identifier for an instance, or the name of a security group. ',
      }),
    ]),
  },
  {
    ref: 'RemoveSourceIdentifierFromSubscriptionMessage',
    description: 'Represents the input to <a>RemoveSourceIdentifierFromSubscription</a>.',
  },
)

export type RemoveSourceIdentifierFromSubscriptionMessage = Static<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon DocumentDB resource that the tags are removed from. This value is an Amazon Resource Name (ARN).',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({ description: 'The tag key (name) of the tag to be removed.' }),
    ]),
  },
  {
    ref: 'RemoveTagsFromResourceMessage',
    description: 'Represents the input to <a>RemoveTagsFromResource</a>.',
  },
)

export type RemoveTagsFromResourceMessage = Static<typeof RemoveTagsFromResourceMessageSchema>

export const ResetDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster parameter group to reset.' }),
    ]),
    ResetAllParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A value that is set to <code>true</code> to reset all parameters in the cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({
          description:
            "A list of parameter names in the cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'ResetDBClusterParameterGroupMessage',
    description: 'Represents the input to <a>ResetDBClusterParameterGroup</a>.',
  },
)

export type ResetDBClusterParameterGroupMessage = Static<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const RestoreDBClusterFromSnapshotMessageSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'Provides the list of Amazon EC2 Availability Zones that instances in the restored DB cluster can be created in.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the cluster to create from the snapshot or cluster snapshot. This parameter isn't case sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
      }),
    ]),
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the snapshot or cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a cluster snapshot. However, you can use only the ARN to specify a snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing snapshot.</p> </li> </ul>',
      }),
    ]),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The database engine to use for the new cluster.</p> <p>Default: The same as source.</p> <p>Constraint: Must be compatible with the engine of the source.</p>',
      }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the database engine to use for the new cluster.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>.</p> <p>Default: The same port as the original cluster.</p>',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the subnet group to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            'A list of virtual private cloud (VPC) security groups that the new cluster will belong to.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the restored cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier to use when restoring an encrypted cluster from a DB snapshot or cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the snapshot or cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the snapshot or the cluster snapshot.</p> </li> <li> <p>If the snapshot or the cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
        }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
        }),
      ]),
    ),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB cluster parameter group to associate with this DB cluster.</p> <p> <i>Type:</i> String.       <i>Required:</i> No.</p> <p>If this argument is omitted, the default DB cluster parameter group is used. If supplied, must match the name of an existing default DB cluster parameter group. The string must consist of from 1 to 255 letters, numbers or hyphens. Its first character must be a letter, and it cannot end with a hyphen or contain two consecutive hyphens.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RestoreDBClusterFromSnapshotMessage',
    description: 'Represents the input to <a>RestoreDBClusterFromSnapshot</a>.',
  },
)

export type RestoreDBClusterFromSnapshotMessage = Static<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the new cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    RestoreType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>Constraints: You can't specify <code>copy-on-write</code> if the engine version of the source DB cluster is earlier than 1.11.</p> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
        }),
      ]),
    ),
    SourceDBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the source cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <code>DBCluster</code>.</p> </li> </ul>',
      }),
    ]),
    RestoreToTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The date and time to restore the cluster to.</p> <p>Valid values: A time in Universal Coordinated Time (UTC) format.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the instance.</p> </li> <li> <p>Must be specified if the <code>UseLatestRestorableTime</code> parameter is not provided.</p> </li> <li> <p>Cannot be specified if the <code>UseLatestRestorableTime</code> parameter is <code>true</code>.</p> </li> <li> <p>Cannot be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code>.</p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
        }),
      ]),
    ),
    UseLatestRestorableTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A value that is set to <code>true</code> to restore the cluster to the latest restorable backup time, and <code>false</code> otherwise. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>RestoreToTime</code> parameter is provided.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the new cluster accepts connections.</p> <p>Constraints: Must be a value from <code>1150</code> to <code>65535</code>. </p> <p>Default: The default port for the engine.</p>',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The subnet group name to use for the new cluster.</p> <p>Constraints: If provided, must match the name of an existing <code>DBSubnetGroup</code>.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({ description: 'A list of VPC security groups that the new cluster belongs to.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the restored cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The KMS key identifier to use when restoring an encrypted cluster from an encrypted cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a cluster with the same Amazon Web Services account that owns the KMS encryption key used to encrypt the new cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new cluster and encrypt the new cluster with an KMS key that is different from the KMS key used to encrypt the source cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the cluster is encrypted, then the restored cluster is encrypted using the KMS key that was used to encrypt the source cluster.</p> </li> <li> <p>If the cluster is not encrypted, then the restored cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a cluster that is not encrypted, then the restore request is rejected.</p>',
        }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that must be enabled for exporting to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Specifies whether this cluster can be deleted. If <code>DeletionProtection</code> is enabled, the cluster cannot be deleted unless it is modified and <code>DeletionProtection</code> is disabled. <code>DeletionProtection</code> protects clusters from being accidentally deleted.',
        }),
      ]),
    ),
  },
  {
    ref: 'RestoreDBClusterToPointInTimeMessage',
    description: 'Represents the input to <a>RestoreDBClusterToPointInTime</a>.',
  },
)

export type RestoreDBClusterToPointInTimeMessage = Static<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const StartDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the cluster to restart. Example: <code>docdb-2019-05-28-15-24-52</code> ',
      }),
    ]),
  },
  { ref: 'StartDBClusterMessage' },
)

export type StartDBClusterMessage = Static<typeof StartDBClusterMessageSchema>

export const StopDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the cluster to stop. Example: <code>docdb-2019-05-28-15-24-52</code> ',
      }),
    ]),
  },
  { ref: 'StopDBClusterMessage' },
)

export type StopDBClusterMessage = Static<typeof StopDBClusterMessageSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
