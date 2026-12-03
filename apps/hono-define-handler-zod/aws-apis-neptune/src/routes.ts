import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DBClusterNotFoundFaultSchema = z.any()

export type DBClusterNotFoundFault = z.infer<typeof DBClusterNotFoundFaultSchema>

export const DBClusterRoleAlreadyExistsFaultSchema = z.any()

export type DBClusterRoleAlreadyExistsFault = z.infer<typeof DBClusterRoleAlreadyExistsFaultSchema>

export const InvalidDBClusterStateFaultSchema = z.any()

export type InvalidDBClusterStateFault = z.infer<typeof InvalidDBClusterStateFaultSchema>

export const DBClusterRoleQuotaExceededFaultSchema = z.any()

export type DBClusterRoleQuotaExceededFault = z.infer<typeof DBClusterRoleQuotaExceededFaultSchema>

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
              'The Amazon customer account associated with the event notification subscription.',
          }),
      )
      .exactOptional(),
    CustSubscriptionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The event notification subscription Id.' }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The topic ARN of the event notification subscription.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that Neptune no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          }),
      )
      .exactOptional(),
    SubscriptionCreationTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the event notification subscription was created.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source type for the event notification subscription.' }),
      )
      .exactOptional(),
    SourceIdsList: z
      .intersection(
        SourceIdsListSchema,
        z
          .any()
          .meta({ description: 'A list of source IDs for the event notification subscription.' }),
      )
      .exactOptional(),
    EventCategoriesList: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description: 'A list of event categories for the event notification subscription.',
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
              'A Boolean value indicating if the subscription is enabled. True indicates the subscription is enabled.',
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
  .meta({
    description:
      'Contains the results of a successful invocation of the <a>DescribeEventSubscriptions</a> action.',
  })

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
              "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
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
              "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Metadata assigned to an Amazon Neptune resource consisting of a key-value pair.',
  })

export type Tag = z.infer<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = z.any()

export type DBInstanceNotFoundFault = z.infer<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = z.any()

export type DBSnapshotNotFoundFault = z.infer<typeof DBSnapshotNotFoundFaultSchema>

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
              'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <a>ApplyPendingMaintenanceAction</a> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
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
          .meta({ description: 'The ARN of the resource that has pending maintenance actions.' }),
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
  .meta({ description: 'Describes the pending maintenance actions for a resource.' })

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

export const DBClusterParameterGroupSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the name of the DB cluster parameter group.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the name of the DB parameter group family that this DB cluster parameter group is compatible with.',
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
              'Provides the customer-specified description for this DB cluster parameter group.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) for the DB cluster parameter group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBClusterParameterGroups</a> action.</p>',
  })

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
              'Provides the list of EC2 Availability Zones that instances in the DB cluster snapshot can be restored in.',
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
              "<p>Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.</p> <p>After you restore a DB cluster using a <code>DBClusterSnapshotIdentifier</code>, you must specify the same <code>DBClusterSnapshotIdentifier</code> for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.</p> <p>However, if you don't specify the <code>DBClusterSnapshotIdentifier</code>, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the <code>DBClusterSnapshotIdentifier</code>, and the original DB cluster is deleted.</p>",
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
              'Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created from.',
          }),
      )
      .exactOptional(),
    SnapshotCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the database engine.' }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Specifies the allocated storage size in gibibytes (GiB).' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the status of this DB cluster snapshot.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the port that the DB cluster was listening on at the time of the snapshot.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides the VPC ID associated with the DB cluster snapshot.' }),
      )
      .exactOptional(),
    ClusterCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the version of the database engine for this DB cluster snapshot.',
          }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the license model information for this DB cluster snapshot.',
          }),
      )
      .exactOptional(),
    SnapshotType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the type of the DB cluster snapshot.' }),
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
        z.any().meta({ description: 'Specifies whether the DB cluster snapshot is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster snapshot.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the DB cluster snapshot.' }),
      )
      .exactOptional(),
    SourceDBClusterSnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource Name (ARN) for the source DB cluster snapshot, otherwise, a null value.',
          }),
      )
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details for an Amazon Neptune DB cluster snapshot</p> <p>This data type is used as a response element in the <a>DescribeDBClusterSnapshots</a> action.</p>',
  })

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

export const DBParameterGroupSchema = z
  .object({
    DBParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the name of the DB parameter group.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the name of the DB parameter group family that this DB parameter group is compatible with.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the customer-specified description for this DB parameter group.',
          }),
      )
      .exactOptional(),
    DBParameterGroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune DB parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBParameterGroups</a> action.</p>',
  })

export type DBParameterGroup = z.infer<typeof DBParameterGroupSchema>

export const CopyDBParameterGroupResultSchema = z.object({
  DBParameterGroup: DBParameterGroupSchema.exactOptional(),
})

export type CopyDBParameterGroupResult = z.infer<typeof CopyDBParameterGroupResultSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const DBClusterOptionGroupStatusSchema = z
  .object({
    DBClusterOptionGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
  })
  .meta({ description: 'Not supported by Neptune.' })

export type DBClusterOptionGroupStatus = z.infer<typeof DBClusterOptionGroupStatusSchema>

export const DBClusterOptionGroupMembershipsSchema = z.array(
  z.intersection(DBClusterOptionGroupStatusSchema, z.any()),
)

export type DBClusterOptionGroupMemberships = z.infer<typeof DBClusterOptionGroupMembershipsSchema>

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
            description: 'Specifies the instance identifier for this member of the DB cluster.',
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
              'Value that is <code>true</code> if the cluster member is the primary instance for the DB cluster and <code>false</code> otherwise.',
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
              'Specifies the status of the DB cluster parameter group for this member of the DB cluster.',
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
              'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an instance that is part of a DB cluster.' })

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
      'This data type is used as a response element for queries on VPC security group membership.',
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
              'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.',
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
              '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon services on your behalf.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FeatureName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the feature associated with the Amazon Identity and Access Management (IAM) role. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Amazon Identity and Access Management (IAM) role that is associated with a DB cluster.',
  })

export type DBClusterRole = z.infer<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = z.array(z.intersection(DBClusterRoleSchema, z.any()))

export type DBClusterRoles = z.infer<typeof DBClusterRolesSchema>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const LogTypeListSchema = z.array(StringSchema)

export type LogTypeList = z.infer<typeof LogTypeListSchema>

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
              'Log types that are in the process of being enabled. After they are enabled, these log types are exported to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
  })

export type PendingCloudwatchLogsExports = z.infer<typeof PendingCloudwatchLogsExportsSchema>

export const ClusterPendingModifiedValuesSchema = z
  .object({
    PendingCloudwatchLogsExports: z
      .intersection(
        PendingCloudwatchLogsExportsSchema,
        z
          .any()
          .meta({
            description:
              'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DBClusterIdentifier value for the DB cluster.' }),
      )
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The database engine version.' }))
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The number of days for which automatic DB snapshots are retained.',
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
              "The allocated storage size in gibibytes (GiB) for database engines. For Neptune, <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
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
              'The Provisioned IOPS (I/O operations per second) value. This setting is only for non-Aurora Multi-AZ DB clusters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  })

export type ClusterPendingModifiedValues = z.infer<typeof ClusterPendingModifiedValuesSchema>

export const DoubleOptionalSchema = z.number()

export type DoubleOptional = z.infer<typeof DoubleOptionalSchema>

export const ServerlessV2ScalingConfigurationInfoSchema = z
  .object({
    MinCapacity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Shows the scaling configuration for a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  })

export type ServerlessV2ScalingConfigurationInfo = z.infer<
  typeof ServerlessV2ScalingConfigurationInfoSchema
>

export const GlobalClusterIdentifierSchema = z
  .string()
  .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(255)

export type GlobalClusterIdentifier = z.infer<typeof GlobalClusterIdentifierSchema>

export const DBClusterSchema = z
  .object({
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size is not fixed, but instead automatically adjusts as needed.',
          }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.',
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
              'Specifies the number of days for which automatic DB snapshots are retained.',
          }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the name of the initial database of this DB cluster that was provided at create time, if one was specified when the DB cluster was created. This same name is returned for the life of the DB cluster.',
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
              'Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the name of the DB cluster parameter group for the DB cluster.',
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
              'Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this DB cluster.' }),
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
              'Specifies the earliest time to which a database can be restored with point-in-time restore.',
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
              'Specifies the connection endpoint for the primary instance of the DB cluster.',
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
              '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Read Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Neptune distributes the connection requests among the Read Replicas in the DB cluster. This functionality can help balance your read workload across multiple Read Replicas in your DB cluster.</p> <p>If a failover occurs, and the Read Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Read Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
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
              'Specifies whether the DB cluster has instances in multiple Availability Zones.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Provides the name of the database engine to be used for this DB cluster.',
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
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    DBClusterOptionGroupMemberships: z
      .intersection(
        DBClusterOptionGroupMembershipsSchema,
        z.any().meta({ description: 'Not supported by Neptune.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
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
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    ReadReplicaIdentifiers: z
      .intersection(
        ReadReplicaIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more identifiers of the Read Replicas associated with this DB cluster.',
          }),
      )
      .exactOptional(),
    DBClusterMembers: z
      .intersection(
        DBClusterMemberListSchema,
        z
          .any()
          .meta({ description: 'Provides the list of instances that make up the DB cluster.' }),
      )
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description: 'Provides a list of VPC security groups that the DB cluster belongs to.',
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
        z.any().meta({ description: 'Specifies whether the DB cluster is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster.',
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
              'The Amazon Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB cluster is accessed.',
          }),
      )
      .exactOptional(),
    DBClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB cluster.' }),
      )
      .exactOptional(),
    AssociatedRoles: z
      .intersection(
        DBClusterRolesSchema,
        z
          .any()
          .meta({
            description:
              'Provides a list of the Amazon Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon services on your behalf.',
          }),
      )
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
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
              'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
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
              ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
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
              'A list of log types that this DB cluster is configured to export to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    PendingModifiedValues: z
      .intersection(
        ClusterPendingModifiedValuesSchema,
        z
          .any()
          .meta({
            description:
              'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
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
              "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
          }),
      )
      .exactOptional(),
    CrossAccountClone: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, the DB cluster can be cloned across accounts.',
          }),
      )
      .exactOptional(),
    AutomaticRestartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'Time at which the DB cluster will be automatically restarted.' }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationInfoSchema.exactOptional(),
    GlobalClusterIdentifier: z
      .intersection(
        GlobalClusterIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster.</p> <p>This data type is used as a response element in the <a>DescribeDBClusters</a> action.</p>',
  })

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

export const InvalidDBInstanceStateFaultSchema = z.any()

export type InvalidDBInstanceStateFault = z.infer<typeof InvalidDBInstanceStateFaultSchema>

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

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const CreateDBClusterEndpointOutputSchema = z
  .object({
    DBClusterEndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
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
              'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    DBClusterEndpointResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the endpoint.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
    CustomEndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          }),
      )
      .exactOptional(),
    StaticMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'List of DB instance identifiers that are part of the custom endpoint group.',
          }),
      )
      .exactOptional(),
    ExcludedMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          }),
      )
      .exactOptional(),
    DBClusterEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  })

export type CreateDBClusterEndpointOutput = z.infer<typeof CreateDBClusterEndpointOutputSchema>

export const DBClusterEndpointQuotaExceededFaultSchema = z.any()

export type DBClusterEndpointQuotaExceededFault = z.infer<
  typeof DBClusterEndpointQuotaExceededFaultSchema
>

export const DBClusterEndpointAlreadyExistsFaultSchema = z.any()

export type DBClusterEndpointAlreadyExistsFault = z.infer<
  typeof DBClusterEndpointAlreadyExistsFaultSchema
>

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
        z.any().meta({ description: 'Specifies the DNS address of the DB instance.' }),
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
      '<p>Specifies a connection endpoint.</p> <p>For the data structure that represents Amazon Neptune DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const DBSecurityGroupMembershipSchema = z
  .object({
    DBSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the DB security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies membership in a designated DB security group.' })

export type DBSecurityGroupMembership = z.infer<typeof DBSecurityGroupMembershipSchema>

export const DBSecurityGroupMembershipListSchema = z.array(
  z.intersection(DBSecurityGroupMembershipSchema, z.any()),
)

export type DBSecurityGroupMembershipList = z.infer<typeof DBSecurityGroupMembershipListSchema>

export const DBParameterGroupStatusSchema = z
  .object({
    DBParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DP parameter group.' }),
      )
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of parameter updates.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <a>CreateDBInstance</a> </p> </li> <li> <p> <a>DeleteDBInstance</a> </p> </li> <li> <p> <a>ModifyDBInstance</a> </p> </li> <li> <p> <a>RebootDBInstance</a> </p> </li> </ul>',
  })

export type DBParameterGroupStatus = z.infer<typeof DBParameterGroupStatusSchema>

export const DBParameterGroupStatusListSchema = z.array(
  z.intersection(DBParameterGroupStatusSchema, z.any()),
)

export type DBParameterGroupStatusList = z.infer<typeof DBParameterGroupStatusListSchema>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the availability zone.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an Availability Zone.' })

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
        z.any().meta({ description: 'Specifies the EC2 Availability Zone that the subnet is in.' }),
      )
      .exactOptional(),
    SubnetStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the status of the subnet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies a subnet.</p> <p> This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(z.intersection(SubnetSchema, z.any()))

export type SubnetList = z.infer<typeof SubnetListSchema>

export const DBSubnetGroupSchema = z
  .object({
    DBSubnetGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the DB subnet group.' }))
      .exactOptional(),
    DBSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the description of the DB subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VpcId of the DB subnet group.' }),
      )
      .exactOptional(),
    SubnetGroupStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the status of the DB subnet group.' }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z.any().meta({ description: ' Contains a list of <a>Subnet</a> elements.' }),
      )
      .exactOptional(),
    DBSubnetGroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune DB subnet group.</p> <p>This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  })

export type DBSubnetGroup = z.infer<typeof DBSubnetGroupSchema>

export const PendingModifiedValuesSchema = z
  .object({
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Contains the new <code>DBInstanceClass</code> for the DB instance that will be applied or is currently being applied.',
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
              ' Contains the new <code>AllocatedStorage</code> size for the DB instance that will be applied or is currently being applied.',
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Specifies the pending port for the DB instance.' }),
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
              'Indicates that the Single-AZ DB instance is to change to a Multi-AZ deployment.',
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
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the new Provisioned IOPS value for the DB instance that will be applied or is currently being applied.',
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
              ' Contains the new <code>DBInstanceIdentifier</code> for the DB instance that will be applied or is currently being applied.',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the storage type to be associated with the DB instance.',
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the identifier of the CA certificate for the DB instance.',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new DB subnet group for the DB instance.' }),
      )
      .exactOptional(),
    PendingCloudwatchLogsExports: z
      .intersection(
        PendingCloudwatchLogsExportsSchema,
        z
          .any()
          .meta({
            description:
              'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' This data type is used as a response element in the <a>ModifyDBInstance</a> action.',
  })

export type PendingModifiedValues = z.infer<typeof PendingModifiedValuesSchema>

export const ReadReplicaDBInstanceIdentifierListSchema = z.array(
  z.intersection(StringSchema, z.any()),
)

export type ReadReplicaDBInstanceIdentifierList = z.infer<
  typeof ReadReplicaDBInstanceIdentifierListSchema
>

export const ReadReplicaDBClusterIdentifierListSchema = z.array(
  z.intersection(StringSchema, z.any()),
)

export type ReadReplicaDBClusterIdentifierList = z.infer<
  typeof ReadReplicaDBClusterIdentifierListSchema
>

export const OptionGroupMembershipSchema = z
  .object({
    OptionGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
  })
  .meta({ description: 'Not supported by Neptune.' })

export type OptionGroupMembership = z.infer<typeof OptionGroupMembershipSchema>

export const OptionGroupMembershipListSchema = z.array(
  z.intersection(OptionGroupMembershipSchema, z.any()),
)

export type OptionGroupMembershipList = z.infer<typeof OptionGroupMembershipListSchema>

export const DBInstanceStatusInfoSchema = z
  .object({
    StatusType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'This value is currently "read replication."' }),
      )
      .exactOptional(),
    Normal: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value that is true if the instance is operating normally, or false if the instance is in an error state.',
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
              'Status of the DB instance. For a StatusType of read replica, the values can be replicating, error, stopped, or terminated.',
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
  .meta({ description: 'Provides a list of status information for a DB instance.' })

export type DBInstanceStatusInfo = z.infer<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = z.array(
  z.intersection(DBInstanceStatusInfoSchema, z.any()),
)

export type DBInstanceStatusInfoList = z.infer<typeof DBInstanceStatusInfoListSchema>

export const DomainMembershipSchema = z
  .object({
    Domain: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the Active Directory Domain.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The status of the DB instance's Active Directory Domain membership, such as joined, pending-join, failed etc).",
          }),
      )
      .exactOptional(),
    FQDN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The fully qualified domain name of the Active Directory Domain.' }),
      )
      .exactOptional(),
    IAMRoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IAM role to be used when making API calls to the Directory Service.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An Active Directory Domain membership record associated with a DB instance.',
  })

export type DomainMembership = z.infer<typeof DomainMembershipSchema>

export const DomainMembershipListSchema = z.array(z.intersection(DomainMembershipSchema, z.any()))

export type DomainMembershipList = z.infer<typeof DomainMembershipListSchema>

export const DBInstanceSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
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
              'Contains the name of the compute and memory capacity class of the DB instance.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the name of the database engine to be used for this DB instance.',
          }),
      )
      .exactOptional(),
    DBInstanceStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this database.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    DBName: z
      .intersection(StringSchema, z.any().meta({ description: 'The database name.' }))
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'Specifies the connection endpoint.' }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Provides the date and time the DB instance was created.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days for which automatic DB snapshots are retained.',
          }),
      )
      .exactOptional(),
    DBSecurityGroups: z
      .intersection(
        DBSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              ' Provides List of DB security group elements containing only <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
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
              'Provides a list of VPC security group elements that the DB instance belongs to.',
          }),
      )
      .exactOptional(),
    DBParameterGroups: z
      .intersection(
        DBParameterGroupStatusListSchema,
        z
          .any()
          .meta({
            description: 'Provides the list of DB parameter groups applied to this DB instance.',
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
              'Specifies the name of the Availability Zone the DB instance is located in.',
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
              'Specifies information on the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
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
              'Specifies that changes to the DB instance are pending. This element is only included when changes are pending. Specific changes are identified by subelements.',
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
    MultiAZ: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies if the DB instance is a Multi-AZ deployment.' }),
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
          .meta({ description: 'Indicates that minor version patches are applied automatically.' }),
      )
      .exactOptional(),
    ReadReplicaSourceDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the identifier of the source DB instance if this DB instance is a Read Replica.',
          }),
      )
      .exactOptional(),
    ReadReplicaDBInstanceIdentifiers: z
      .intersection(
        ReadReplicaDBInstanceIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more identifiers of the Read Replicas associated with this DB instance.',
          }),
      )
      .exactOptional(),
    ReadReplicaDBClusterIdentifiers: z
      .intersection(
        ReadReplicaDBClusterIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more identifiers of DB clusters that are Read Replicas of this DB instance.',
          }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'License model information for this DB instance.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'Specifies the Provisioned IOPS (I/O operations per second) value.',
          }),
      )
      .exactOptional(),
    OptionGroupMemberships: z
      .intersection(
        OptionGroupMembershipListSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    SecondaryAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If present, specifies the name of the secondary Availability Zone for a DB instance with multi-AZ support.',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'This flag should no longer be used.', deprecated: true }),
      )
      .exactOptional(),
    StatusInfos: z
      .intersection(
        DBInstanceStatusInfoListSchema,
        z
          .any()
          .meta({
            description:
              'The status of a Read Replica. If the instance is not a Read Replica, this is blank.',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the storage type associated with DB instance.' }),
      )
      .exactOptional(),
    TdeCredentialArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN from the key store with which the instance is associated for TDE encryption.',
          }),
      )
      .exactOptional(),
    DbInstancePort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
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
              'If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Not supported: The encryption for DB instances is managed by the DB cluster.',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Not supported: The encryption for DB instances is managed by the DB cluster.',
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
              'The Amazon Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB instance is accessed.',
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the CA certificate for this DB instance.' }),
      )
      .exactOptional(),
    DomainMemberships: z
      .intersection(DomainMembershipListSchema, z.any().meta({ description: 'Not supported' }))
      .exactOptional(),
    CopyTagsToSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether tags are copied from the DB instance to snapshots of the DB instance.',
          }),
      )
      .exactOptional(),
    MonitoringInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance.',
          }),
      )
      .exactOptional(),
    EnhancedMonitoringResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the Enhanced Monitoring metrics data for the DB instance.',
          }),
      )
      .exactOptional(),
    MonitoringRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN for the IAM role that permits Neptune to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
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
              'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance. ',
          }),
      )
      .exactOptional(),
    DBInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB instance.' }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(StringSchema, z.any().meta({ description: 'Not supported.' }))
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if Amazon Identity and Access Management (IAM) authentication is enabled, and otherwise false.',
          }),
      )
      .exactOptional(),
    PerformanceInsightsEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    PerformanceInsightsKMSKeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    EnabledCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of log types that this DB instance is configured to export to CloudWatch Logs.',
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
              'Indicates whether or not the DB instance has deletion protection enabled. The instance can\'t be deleted when deletion protection is enabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune DB instance.</p> <p>This data type is used as a response element in the <a>DescribeDBInstances</a> action.</p>',
  })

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

export const ProvisionedIopsNotAvailableInAZFaultSchema = z.any()

export type ProvisionedIopsNotAvailableInAZFault = z.infer<
  typeof ProvisionedIopsNotAvailableInAZFaultSchema
>

export const OptionGroupNotFoundFaultSchema = z.any()

export type OptionGroupNotFoundFault = z.infer<typeof OptionGroupNotFoundFaultSchema>

export const StorageTypeNotSupportedFaultSchema = z.any()

export type StorageTypeNotSupportedFault = z.infer<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = z.any()

export type AuthorizationNotFoundFault = z.infer<typeof AuthorizationNotFoundFaultSchema>

export const DomainNotFoundFaultSchema = z.any()

export type DomainNotFoundFault = z.infer<typeof DomainNotFoundFaultSchema>

export const CreateDBParameterGroupResultSchema = z.object({
  DBParameterGroup: DBParameterGroupSchema.exactOptional(),
})

export type CreateDBParameterGroupResult = z.infer<typeof CreateDBParameterGroupResultSchema>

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

export const ReadersArnListSchema = z.array(StringSchema)

export type ReadersArnList = z.infer<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = z
  .object({
    DBClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) for each Neptune cluster. ' }),
      )
      .exactOptional(),
    Readers: z
      .intersection(
        ReadersArnListSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Neptune global database. ',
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
              ' Specifies whether the Neptune cluster is the primary cluster (that is, has read-write capability) for the Neptune global database with which it is associated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A data structure with information about any primary and secondary clusters associated with an Neptune global database. ',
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
              'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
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
              'An immutable identifier for the global database that is unique within in all regions. This identifier is found in CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
          }),
      )
      .exactOptional(),
    GlobalClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the global database.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the current state of this global database.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Neptune database engine used by the global database (<code>"neptune"</code>).',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Neptune engine version used by the global database.' }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'The storage encryption setting for the global database.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'The deletion protection setting for the global database.' }),
      )
      .exactOptional(),
    GlobalClusterMembers: z
      .intersection(
        GlobalClusterMemberListSchema,
        z
          .any()
          .meta({
            description:
              'A list of cluster ARNs and instance ARNs for all the DB clusters that are part of the global database.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Neptune global database.</p> <p>This data type is used as a response element for the <a>CreateGlobalCluster</a>, <a>DescribeGlobalClusters</a>, <a>ModifyGlobalCluster</a>, <a>DeleteGlobalCluster</a>, <a>FailoverGlobalCluster</a>, and <a>RemoveFromGlobalCluster</a> actions.</p>',
  })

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

export const DeleteDBClusterEndpointOutputSchema = z
  .object({
    DBClusterEndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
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
              'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    DBClusterEndpointResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the endpoint.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
    CustomEndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          }),
      )
      .exactOptional(),
    StaticMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'List of DB instance identifiers that are part of the custom endpoint group.',
          }),
      )
      .exactOptional(),
    ExcludedMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          }),
      )
      .exactOptional(),
    DBClusterEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  })

export type DeleteDBClusterEndpointOutput = z.infer<typeof DeleteDBClusterEndpointOutputSchema>

export const InvalidDBClusterEndpointStateFaultSchema = z.any()

export type InvalidDBClusterEndpointStateFault = z.infer<
  typeof InvalidDBClusterEndpointStateFaultSchema
>

export const DBClusterEndpointNotFoundFaultSchema = z.any()

export type DBClusterEndpointNotFoundFault = z.infer<typeof DBClusterEndpointNotFoundFaultSchema>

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

export const DBClusterEndpointSchema = z
  .object({
    DBClusterEndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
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
              'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    DBClusterEndpointResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the endpoint.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
    CustomEndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          }),
      )
      .exactOptional(),
    StaticMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'List of DB instance identifiers that are part of the custom endpoint group.',
          }),
      )
      .exactOptional(),
    ExcludedMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          }),
      )
      .exactOptional(),
    DBClusterEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  })

export type DBClusterEndpoint = z.infer<typeof DBClusterEndpointSchema>

export const DBClusterEndpointListSchema = z.array(z.intersection(DBClusterEndpointSchema, z.any()))

export type DBClusterEndpointList = z.infer<typeof DBClusterEndpointListSchema>

export const DBClusterEndpointMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
  DBClusterEndpoints: z
    .intersection(
      DBClusterEndpointListSchema,
      z
        .any()
        .meta({
          description:
            'Contains the details of the endpoints associated with the cluster and matching any filter conditions.',
        }),
    )
    .exactOptional(),
})

export type DBClusterEndpointMessage = z.infer<typeof DBClusterEndpointMessageSchema>

export const FilterValueListSchema = z.array(z.intersection(StringSchema, z.any()))

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'This parameter is not currently supported.' }),
    ),
    Values: z.intersection(
      FilterValueListSchema,
      z.any().meta({ description: 'This parameter is not currently supported.' }),
    ),
  })
  .meta({ description: 'This type is not currently supported.' })

export type Filter = z.infer<typeof FilterSchema>

export const DBClusterParameterGroupListSchema = z.array(
  z.intersection(DBClusterParameterGroupSchema, z.any()),
)

export type DBClusterParameterGroupList = z.infer<typeof DBClusterParameterGroupListSchema>

export const DBClusterParameterGroupsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  DBClusterParameterGroups: z
    .intersection(
      DBClusterParameterGroupListSchema,
      z.any().meta({ description: 'A list of DB cluster parameter groups.' }),
    )
    .exactOptional(),
})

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
        z.any().meta({ description: 'Specifies the engine specific parameters type.' }),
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
              ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
  .meta({ description: 'Specifies a parameter.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersListSchema = z.array(z.intersection(ParameterSchema, z.any()))

export type ParametersList = z.infer<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = z.object({
  Parameters: z
    .intersection(
      ParametersListSchema,
      z
        .any()
        .meta({ description: 'Provides a list of parameters for the DB cluster parameter group.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous DescribeDBClusterParameters request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
})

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
              '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
              '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon account to copy or restore.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
            description:
              'The identifier of the manual DB cluster snapshot that the attributes apply to.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotAttributes: z
      .intersection(
        DBClusterSnapshotAttributeListSchema,
        z
          .any()
          .meta({
            description: 'The list of attributes and values for the manual DB cluster snapshot.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the results of a successful call to the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to copy or restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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

export const DBClusterSnapshotMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous <a>DescribeDBClusterSnapshots</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
  DBClusterSnapshots: z
    .intersection(
      DBClusterSnapshotListSchema,
      z.any().meta({ description: 'Provides a list of DB cluster snapshots for the user.' }),
    )
    .exactOptional(),
})

export type DBClusterSnapshotMessage = z.infer<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = z.array(z.intersection(DBClusterSchema, z.any()))

export type DBClusterList = z.infer<typeof DBClusterListSchema>

export const DBClusterMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token that can be used in a subsequent DescribeDBClusters request.',
        }),
    )
    .exactOptional(),
  DBClusters: z
    .intersection(
      DBClusterListSchema,
      z.any().meta({ description: 'Contains a list of DB clusters for the user.' }),
    )
    .exactOptional(),
})

export type DBClusterMessage = z.infer<typeof DBClusterMessageSchema>

export const CharacterSetSchema = z
  .object({
    CharacterSetName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the character set.' }))
      .exactOptional(),
    CharacterSetDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the character set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a character set.' })

export type CharacterSet = z.infer<typeof CharacterSetSchema>

export const SupportedCharacterSetsListSchema = z.array(z.intersection(CharacterSetSchema, z.any()))

export type SupportedCharacterSetsList = z.infer<typeof SupportedCharacterSetsListSchema>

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
            description:
              'The version of the database engine that a DB instance can be upgraded to.',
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
              'A value that indicates whether the target version is applied to any source DB instances that have AutoMinorVersionUpgrade set to true.',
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
    SupportsGlobalDatabases: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Neptune global databases with the target engine version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The version of the database engine that a DB instance can be upgraded to.',
  })

export type UpgradeTarget = z.infer<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = z.array(z.intersection(UpgradeTargetSchema, z.any()))

export type ValidUpgradeTargetList = z.infer<typeof ValidUpgradeTargetListSchema>

export const TimezoneSchema = z
  .object({
    TimezoneName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the time zone.' }))
      .exactOptional(),
  })
  .meta({ description: 'A time zone associated with a <a>DBInstance</a>.' })

export type Timezone = z.infer<typeof TimezoneSchema>

export const SupportedTimezonesListSchema = z.array(z.intersection(TimezoneSchema, z.any()))

export type SupportedTimezonesList = z.infer<typeof SupportedTimezonesListSchema>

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
          .meta({
            description: 'The name of the DB parameter group family for the database engine.',
          }),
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
    DefaultCharacterSet: z
      .intersection(
        CharacterSetSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    SupportedCharacterSets: z
      .intersection(
        SupportedCharacterSetsListSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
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
    SupportedTimezones: z
      .intersection(
        SupportedTimezonesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the time zones supported by this engine for the <code>Timezone</code> parameter of the <code>CreateDBInstance</code> action.',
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
              'The types of logs that the database engine has available for export to CloudWatch Logs.',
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
              'A value that indicates whether the engine version supports exporting the log types specified by ExportableLogTypes to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    SupportsReadReplica: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the database engine version supports read replicas.',
          }),
      )
      .exactOptional(),
    SupportsGlobalDatabases: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Aurora global databases with a specific DB engine version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' This data type is used as a response element in the action <a>DescribeDBEngineVersions</a>.',
  })

export type DBEngineVersion = z.infer<typeof DBEngineVersionSchema>

export const DBEngineVersionListSchema = z.array(z.intersection(DBEngineVersionSchema, z.any()))

export type DBEngineVersionList = z.infer<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  DBEngineVersions: z
    .intersection(
      DBEngineVersionListSchema,
      z.any().meta({ description: ' A list of <code>DBEngineVersion</code> elements.' }),
    )
    .exactOptional(),
})

export type DBEngineVersionMessage = z.infer<typeof DBEngineVersionMessageSchema>

export const DBInstanceListSchema = z.array(z.intersection(DBInstanceSchema, z.any()))

export type DBInstanceList = z.infer<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
  DBInstances: z
    .intersection(
      DBInstanceListSchema,
      z.any().meta({ description: ' A list of <a>DBInstance</a> instances.' }),
    )
    .exactOptional(),
})

export type DBInstanceMessage = z.infer<typeof DBInstanceMessageSchema>

export const DBParameterGroupListSchema = z.array(z.intersection(DBParameterGroupSchema, z.any()))

export type DBParameterGroupList = z.infer<typeof DBParameterGroupListSchema>

export const DBParameterGroupsMessageSchema = z.object({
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
  DBParameterGroups: z
    .intersection(
      DBParameterGroupListSchema,
      z.any().meta({ description: 'A list of <a>DBParameterGroup</a> instances.' }),
    )
    .exactOptional(),
})

export type DBParameterGroupsMessage = z.infer<typeof DBParameterGroupsMessageSchema>

export const DBParameterGroupDetailsSchema = z.object({
  Parameters: z
    .intersection(
      ParametersListSchema,
      z.any().meta({ description: 'A list of <a>Parameter</a> values.' }),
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

export type DBParameterGroupDetails = z.infer<typeof DBParameterGroupDetailsSchema>

export const DBSubnetGroupsSchema = z.array(z.intersection(DBSubnetGroupSchema, z.any()))

export type DBSubnetGroups = z.infer<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  DBSubnetGroups: z
    .intersection(
      DBSubnetGroupsSchema,
      z.any().meta({ description: ' A list of <a>DBSubnetGroup</a> instances.' }),
    )
    .exactOptional(),
})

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
              'Specifies the name of the DB parameter group family that the engine default parameters apply to.',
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
              ' An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z.any().meta({ description: 'Contains a list of engine default parameters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains the result of a successful invocation of the <a>DescribeEngineDefaultParameters</a> action.',
  })

export type EngineDefaults = z.infer<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = z.object({
  EngineDefaults: EngineDefaultsSchema.exactOptional(),
})

export type DescribeEngineDefaultClusterParametersResult = z.infer<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const DescribeEngineDefaultParametersResultSchema = z.object({
  EngineDefaults: EngineDefaultsSchema.exactOptional(),
})

export type DescribeEngineDefaultParametersResult = z.infer<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const EventCategoriesMapSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source type that the returned categories belong to' }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z.any().meta({ description: 'The event categories for the specified source type' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the results of a successful invocation of the <a>DescribeEventCategories</a> action.',
  })

export type EventCategoriesMap = z.infer<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = z.array(
  z.intersection(EventCategoriesMapSchema, z.any()),
)

export type EventCategoriesMapList = z.infer<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = z.object({
  EventCategoriesMapList: z
    .intersection(
      EventCategoriesMapListSchema,
      z.any().meta({ description: 'A list of EventCategoriesMap data types.' }),
    )
    .exactOptional(),
})

export type EventCategoriesMessage = z.infer<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = z.array(
  z.intersection(EventSubscriptionSchema, z.any()),
)

export type EventSubscriptionsList = z.infer<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  EventSubscriptionsList: z
    .intersection(
      EventSubscriptionsListSchema,
      z.any().meta({ description: 'A list of EventSubscriptions data types.' }),
    )
    .exactOptional(),
})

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
  .meta({
    description:
      ' This data type is used as a response element in the <a>DescribeEvents</a> action.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(z.intersection(EventSchema, z.any()))

export type EventList = z.infer<typeof EventListSchema>

export const EventsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
  Events: z
    .intersection(
      EventListSchema,
      z.any().meta({ description: ' A list of <a>Event</a> instances.' }),
    )
    .exactOptional(),
})

export type EventsMessage = z.infer<typeof EventsMessageSchema>

export const GlobalClusterListSchema = z.array(z.intersection(GlobalClusterSchema, z.any()))

export type GlobalClusterList = z.infer<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token. If this parameter is returned in the response, more records are available, which can be retrieved by one or more additional calls to <code>DescribeGlobalClusters</code>.',
        }),
    )
    .exactOptional(),
  GlobalClusters: z
    .intersection(
      GlobalClusterListSchema,
      z
        .any()
        .meta({
          description: 'The list of global clusters and instances returned by this request.',
        }),
    )
    .exactOptional(),
})

export type GlobalClustersMessage = z.infer<typeof GlobalClustersMessageSchema>

export const AvailabilityZoneListSchema = z.array(z.intersection(AvailabilityZoneSchema, z.any()))

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const OrderableDBInstanceOptionSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The engine type of a DB instance.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The engine version of a DB instance.' }),
      )
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DB instance class for a DB instance.' }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The license model for a DB instance.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZoneListSchema,
        z.any().meta({ description: 'A list of Availability Zones for a DB instance.' }),
      )
      .exactOptional(),
    MultiAZCapable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether a DB instance is Multi-AZ capable.' }),
      )
      .exactOptional(),
    ReadReplicaCapable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether a DB instance can have a Read Replica.' }),
      )
      .exactOptional(),
    Vpc: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether a DB instance is in a VPC.' }),
      )
      .exactOptional(),
    SupportsStorageEncryption: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether a DB instance supports encrypted storage.' }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the storage type for a DB instance.' }),
      )
      .exactOptional(),
    SupportsIops: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether a DB instance supports provisioned IOPS.' }),
      )
      .exactOptional(),
    SupportsEnhancedMonitoring: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.',
          }),
      )
      .exactOptional(),
    SupportsIAMDatabaseAuthentication: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether a DB instance supports IAM database authentication.',
          }),
      )
      .exactOptional(),
    SupportsPerformanceInsights: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
      )
      .exactOptional(),
    MinStorageSize: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Minimum storage size for a DB instance.' }),
      )
      .exactOptional(),
    MaxStorageSize: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Maximum storage size for a DB instance.' }),
      )
      .exactOptional(),
    MinIopsPerDbInstance: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Minimum total provisioned IOPS for a DB instance.' }),
      )
      .exactOptional(),
    MaxIopsPerDbInstance: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Maximum total provisioned IOPS for a DB instance.' }),
      )
      .exactOptional(),
    MinIopsPerGib: z
      .intersection(
        DoubleOptionalSchema,
        z.any().meta({ description: 'Minimum provisioned IOPS per GiB for a DB instance.' }),
      )
      .exactOptional(),
    MaxIopsPerGib: z
      .intersection(
        DoubleOptionalSchema,
        z.any().meta({ description: 'Maximum provisioned IOPS per GiB for a DB instance.' }),
      )
      .exactOptional(),
    SupportsGlobalDatabases: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Neptune global databases with a specific combination of other DB engine attributes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains a list of available options for a DB instance.</p> <p> This data type is used as a response element in the <a>DescribeOrderableDBInstanceOptions</a> action.</p>',
  })

export type OrderableDBInstanceOption = z.infer<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = z.array(
  z.intersection(OrderableDBInstanceOptionSchema, z.any()),
)

export type OrderableDBInstanceOptionsList = z.infer<typeof OrderableDBInstanceOptionsListSchema>

export const OrderableDBInstanceOptionsMessageSchema = z.object({
  OrderableDBInstanceOptions: z
    .intersection(
      OrderableDBInstanceOptionsListSchema,
      z
        .any()
        .meta({
          description:
            'An <a>OrderableDBInstanceOption</a> structure containing information about orderable options for the DB instance.',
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
            ' An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
})

export type OrderableDBInstanceOptionsMessage = z.infer<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = z.array(
  z.intersection(ResourcePendingMaintenanceActionsSchema, z.any()),
)

export type PendingMaintenanceActions = z.infer<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = z.object({
  PendingMaintenanceActions: z
    .intersection(
      PendingMaintenanceActionsSchema,
      z.any().meta({ description: 'A list of the pending maintenance actions for the resource.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type PendingMaintenanceActionsMessage = z.infer<
  typeof PendingMaintenanceActionsMessageSchema
>

export const RangeSchema = z
  .object({
    From: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The minimum value in the range.' }))
      .exactOptional(),
    To: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The maximum value in the range.' }))
      .exactOptional(),
    Step: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000, 7,000, 8,000...",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A range of integer values.' })

export type Range = z.infer<typeof RangeSchema>

export const RangeListSchema = z.array(z.intersection(RangeSchema, z.any()))

export type RangeList = z.infer<typeof RangeListSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const DoubleRangeSchema = z
  .object({
    From: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The minimum value in the range.' }))
      .exactOptional(),
    To: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The maximum value in the range.' }))
      .exactOptional(),
  })
  .meta({ description: 'A range of double values.' })

export type DoubleRange = z.infer<typeof DoubleRangeSchema>

export const DoubleRangeListSchema = z.array(z.intersection(DoubleRangeSchema, z.any()))

export type DoubleRangeList = z.infer<typeof DoubleRangeListSchema>

export const ValidStorageOptionsSchema = z
  .object({
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The valid storage types for your DB instance. For example, gp2, io1.',
          }),
      )
      .exactOptional(),
    StorageSize: z
      .intersection(
        RangeListSchema,
        z
          .any()
          .meta({
            description: 'The valid range of storage in gibibytes. For example, 100 to 16384.',
          }),
      )
      .exactOptional(),
    ProvisionedIops: z
      .intersection(
        RangeListSchema,
        z
          .any()
          .meta({ description: 'The valid range of provisioned IOPS. For example, 1000-20000.' }),
      )
      .exactOptional(),
    IopsToStorageRatio: z
      .intersection(
        DoubleRangeListSchema,
        z
          .any()
          .meta({
            description:
              'The valid range of Provisioned IOPS to gibibytes of storage multiplier. For example, 3-10, which means that provisioned IOPS can be between 3 and 10 times storage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about valid modifications that you can make to your DB instance.</p> <p>Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action.</p>',
  })

export type ValidStorageOptions = z.infer<typeof ValidStorageOptionsSchema>

export const ValidStorageOptionsListSchema = z.array(
  z.intersection(ValidStorageOptionsSchema, z.any()),
)

export type ValidStorageOptionsList = z.infer<typeof ValidStorageOptionsListSchema>

export const ValidDBInstanceModificationsMessageSchema = z
  .object({
    Storage: z
      .intersection(
        ValidStorageOptionsListSchema,
        z.any().meta({ description: 'Valid storage options for your DB instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action. You can use this information when you call <a>ModifyDBInstance</a>. ',
  })

export type ValidDBInstanceModificationsMessage = z.infer<
  typeof ValidDBInstanceModificationsMessageSchema
>

export const DescribeValidDBInstanceModificationsResultSchema = z.object({
  ValidDBInstanceModificationsMessage: ValidDBInstanceModificationsMessageSchema.exactOptional(),
})

export type DescribeValidDBInstanceModificationsResult = z.infer<
  typeof DescribeValidDBInstanceModificationsResultSchema
>

export const FailoverDBClusterResultSchema = z.object({
  DBCluster: DBClusterSchema.exactOptional(),
})

export type FailoverDBClusterResult = z.infer<typeof FailoverDBClusterResultSchema>

export const FailoverGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type FailoverGlobalClusterResult = z.infer<typeof FailoverGlobalClusterResultSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagList = z.infer<typeof TagListSchema>

export const TagListMessageSchema = z.object({
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'List of tags returned by the ListTagsForResource operation.' }),
    )
    .exactOptional(),
})

export type TagListMessage = z.infer<typeof TagListMessageSchema>

export const ModifyDBClusterResultSchema = z.object({ DBCluster: DBClusterSchema.exactOptional() })

export type ModifyDBClusterResult = z.infer<typeof ModifyDBClusterResultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = z.any()

export type InvalidDBSecurityGroupStateFault = z.infer<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const ModifyDBClusterEndpointOutputSchema = z
  .object({
    DBClusterEndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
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
              'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    DBClusterEndpointResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the endpoint.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
    CustomEndpointType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          }),
      )
      .exactOptional(),
    StaticMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'List of DB instance identifiers that are part of the custom endpoint group.',
          }),
      )
      .exactOptional(),
    ExcludedMembers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          }),
      )
      .exactOptional(),
    DBClusterEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  })

export type ModifyDBClusterEndpointOutput = z.infer<typeof ModifyDBClusterEndpointOutputSchema>

export const DBClusterParameterGroupNameMessageSchema = z.object({
  DBClusterParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        }),
    )
    .exactOptional(),
})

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

export const CertificateNotFoundFaultSchema = z.any()

export type CertificateNotFoundFault = z.infer<typeof CertificateNotFoundFaultSchema>

export const DBParameterGroupNameMessageSchema = z.object({
  DBParameterGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Provides the name of the DB parameter group.' }),
    )
    .exactOptional(),
})

export type DBParameterGroupNameMessage = z.infer<typeof DBParameterGroupNameMessageSchema>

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

export const PromoteReadReplicaDBClusterResultSchema = z.object({
  DBCluster: DBClusterSchema.exactOptional(),
})

export type PromoteReadReplicaDBClusterResult = z.infer<
  typeof PromoteReadReplicaDBClusterResultSchema
>

export const RebootDBInstanceResultSchema = z.object({
  DBInstance: DBInstanceSchema.exactOptional(),
})

export type RebootDBInstanceResult = z.infer<typeof RebootDBInstanceResultSchema>

export const RemoveFromGlobalClusterResultSchema = z.object({
  GlobalCluster: GlobalClusterSchema.exactOptional(),
})

export type RemoveFromGlobalClusterResult = z.infer<typeof RemoveFromGlobalClusterResultSchema>

export const DBClusterRoleNotFoundFaultSchema = z.any()

export type DBClusterRoleNotFoundFault = z.infer<typeof DBClusterRoleNotFoundFaultSchema>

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

export const AddRoleToDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DB cluster to associate the IAM role with.' }),
  ),
  RoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to associate with the Neptune DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      }),
  ),
  FeatureName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the feature for the Neptune DB cluster that the IAM role is to be associated with. For the list of supported feature names, see <a href="neptune/latest/userguide/api-other-apis.html#DBEngineVersion">DBEngineVersion</a>.',
        }),
    )
    .exactOptional(),
})

export type AddRoleToDBClusterMessage = z.infer<typeof AddRoleToDBClusterMessageSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = z.object({
  SubscriptionName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the event notification subscription you want to add a source identifier to.',
      }),
  ),
  SourceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>',
      }),
  ),
})

export type AddSourceIdentifierToSubscriptionMessage = z.infer<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Neptune resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to be assigned to the Amazon Neptune resource.' }),
  ),
})

export type AddTagsToResourceMessage = z.infer<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = z.object({
  ResourceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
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
          "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
      }),
  ),
})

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
      '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
  })

export type CloudwatchLogsExportConfiguration = z.infer<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = z.object({
  SourceDBClusterParameterGroupIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> <li> <p>If the source DB cluster parameter group is in the same Amazon Region as the copy, specify a valid DB parameter group identifier, for example <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source DB parameter group is in a different Amazon Region than the copy, specify a valid DB cluster parameter group ARN, for example <code>arn:aws:rds:us-east-1:123456789012:cluster-pg:custom-cluster-group1</code>.</p> </li> </ul>',
      }),
  ),
  TargetDBClusterParameterGroupIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
      }),
  ),
  TargetDBClusterParameterGroupDescription: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A description for the copied DB cluster parameter group.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags to be assigned to the copied DB cluster parameter group.' }),
    )
    .exactOptional(),
})

export type CopyDBClusterParameterGroupMessage = z.infer<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = z.object({
  SourceDBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the DB cluster snapshot to copy. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>Specify a valid DB snapshot identifier.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
      }),
  ),
  TargetDBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
      }),
  ),
  KmsKeyId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Amazon KMS key ID for an encrypted DB cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon account, then you must specify a value for <code>KmsKeyId</code>.</p> <p> KMS encryption keys are specific to the Amazon Region that they are created in, and you can't use encryption keys from one Amazon Region in another Amazon Region.</p> <p>You cannot encrypt an unencrypted DB cluster snapshot when you copy it. If you try to copy an unencrypted DB cluster snapshot and specify a value for the KmsKeyId parameter, an error is returned.</p>",
        }),
    )
    .exactOptional(),
  PreSignedUrl: z
    .intersection(StringSchema, z.any().meta({ description: 'Not currently supported.' }))
    .exactOptional(),
  CopyTags: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'True to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot, and otherwise false. The default is false.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to assign to the new DB cluster snapshot copy.' }),
    )
    .exactOptional(),
})

export type CopyDBClusterSnapshotMessage = z.infer<typeof CopyDBClusterSnapshotMessageSchema>

export const CopyDBParameterGroupMessageSchema = z.object({
  SourceDBParameterGroupIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> <li> <p>Must specify a valid DB parameter group identifier, for example <code>my-db-param-group</code>, or a valid ARN.</p> </li> </ul>',
      }),
  ),
  TargetDBParameterGroupIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>',
      }),
  ),
  TargetDBParameterGroupDescription: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A description for the copied DB parameter group.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the copied DB parameter group.' }),
    )
    .exactOptional(),
})

export type CopyDBParameterGroupMessage = z.infer<typeof CopyDBParameterGroupMessageSchema>

export const CreateDBClusterEndpointMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
      }),
  ),
  DBClusterEndpointIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier to use for the new endpoint. This parameter is stored as a lowercase string.',
      }),
  ),
  EndpointType: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
      }),
  ),
  StaticMembers: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
    )
    .exactOptional(),
  ExcludedMembers: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the Amazon Neptune resource.' }),
    )
    .exactOptional(),
})

export type CreateDBClusterEndpointMessage = z.infer<typeof CreateDBClusterEndpointMessageSchema>

export const VpcSecurityGroupIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type VpcSecurityGroupIdList = z.infer<typeof VpcSecurityGroupIdListSchema>

export const ServerlessV2ScalingConfigurationSchema = z
  .object({
    MinCapacity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  })

export type ServerlessV2ScalingConfiguration = z.infer<
  typeof ServerlessV2ScalingConfigurationSchema
>

export const CreateDBClusterMessageSchema = z.object({
  AvailabilityZones: z
    .intersection(
      AvailabilityZonesSchema,
      z
        .any()
        .meta({
          description:
            'A list of EC2 Availability Zones that instances in the DB cluster can be created in.',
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
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CharacterSetName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  CopyTagsToSnapshot: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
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
            'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon Neptune will not create a database in the DB cluster you are creating.',
        }),
    )
    .exactOptional(),
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      }),
  ),
  DBClusterParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description: 'A list of EC2 VPC security groups to associate with this DB cluster.',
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
            '<p>A DB subnet group to associate with this DB cluster.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
    )
    .exactOptional(),
  Engine: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>neptune</code> </p>',
      }),
  ),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version number of the database engine to use for the new DB cluster.</p> <p>Example: <code>1.0.2.1</code> </p>',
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
            '<p>The port number on which the instances in the DB cluster accept connections.</p> <p> Default: <code>8182</code> </p>',
        }),
    )
    .exactOptional(),
  MasterUsername: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  MasterUserPassword: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  OptionGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  PreferredBackupWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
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
            'The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to assign to the new DB cluster.' }),
    )
    .exactOptional(),
  StorageEncrypted: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'Specifies whether the DB cluster is encrypted.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon KMS key identifier for an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon Neptune will use the encryption key used to encrypt the source. Otherwise, Amazon Neptune will use your default encryption key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is true and <code>ReplicationSourceIdentifier</code> is not specified, then Amazon Neptune will use your default encryption key.</p> </li> </ul> <p>Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p> <p>If you create a Read Replica of an encrypted DB cluster in another Amazon Region, you must set <code>KmsKeyId</code> to a KMS key ID that is valid in the destination Amazon Region. This key is used to encrypt the Read Replica in that Amazon Region.</p>',
        }),
    )
    .exactOptional(),
  PreSignedUrl: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'This parameter is not currently supported.' }),
    )
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set to <code>true</code>, enables Amazon Identity and Access Management (IAM) authentication for the entire DB cluster (this cannot be set at an instance level).</p> <p>Default: <code>false</code>.</p>',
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
            'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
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
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is enabled.",
        }),
    )
    .exactOptional(),
  ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
  GlobalClusterIdentifier: z
    .intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Neptune global database to which this new DB cluster should be added.',
        }),
    )
    .exactOptional(),
})

export type CreateDBClusterMessage = z.infer<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = z.object({
  DBClusterParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBClusterParameterGroup.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      }),
  ),
  DBParameterGroupFamily: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.',
      }),
  ),
  Description: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The description for the DB cluster parameter group.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'The tags to be assigned to the new DB cluster parameter group.' }),
    )
    .exactOptional(),
})

export type CreateDBClusterParameterGroupMessage = z.infer<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = z.object({
  DBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>',
      }),
  ),
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the DB cluster to create a snapshot for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the DB cluster snapshot.' }),
    )
    .exactOptional(),
})

export type CreateDBClusterSnapshotMessage = z.infer<typeof CreateDBClusterSnapshotMessageSchema>

export const DBSecurityGroupNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type DBSecurityGroupNameList = z.infer<typeof DBSecurityGroupNameListSchema>

export const CreateDBInstanceMessageSchema = z.object({
  DBName: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported.' }))
    .exactOptional(),
  DBInstanceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
      }),
  ),
  AllocatedStorage: z
    .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  DBInstanceClass: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.',
      }),
  ),
  Engine: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>neptune</code> </p>',
      }),
  ),
  MasterUsername: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  MasterUserPassword: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  DBSecurityGroups: z
    .intersection(
      DBSecurityGroupNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of DB security groups to associate with this DB instance.</p> <p>Default: The default DB security group for the database engine.</p>',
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
            "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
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
            "<p> The EC2 Availability Zone that the DB instance is created in</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Region.</p> <p> Example: <code>us-east-1d</code> </p> <p> Constraint: The AvailabilityZone parameter can't be specified if the MultiAZ parameter is set to <code>true</code>. The specified Availability Zone must be in the same Amazon Region as the current endpoint.</p>",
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
            '<p>A DB subnet group to associate with this DB instance.</p> <p>If there is no DB subnet group, then it is a non-VPC DB instance.</p>',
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
            '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
    )
    .exactOptional(),
  DBParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB parameter group to associate with this DB instance. If this argument is omitted, the default DBParameterGroup for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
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
            '<p>The number of days for which automated backups are retained.</p> <p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35</p> </li> <li> <p>Cannot be set to 0 if the DB instance is a source to Read Replicas</p> </li> </ul>',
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
            '<p> The daily time range during which automated backups are created.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p>',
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
            '<p>The port number on which the database accepts connections.</p> <p>Not applicable. The port is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p> Default: <code>8182</code> </p> <p>Type: Integer</p>',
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
            "Specifies if the DB instance is a Multi-AZ deployment. You can't set the AvailabilityZone parameter if the MultiAZ parameter is set to true.",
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
            'The version number of the database engine to use. Currently, setting this parameter has no effect.',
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
            '<p>Indicates that minor engine upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>Default: <code>true</code> </p>',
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
            '<p>License model information for this DB instance.</p> <p> Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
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
            'The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.',
        }),
    )
    .exactOptional(),
  OptionGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  CharacterSetName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  PubliclyAccessible: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'This flag should no longer be used.', deprecated: true }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to assign to the new instance.' }),
    )
    .exactOptional(),
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the DB cluster that the instance will belong to.</p> <p>For information on creating a DB cluster, see <a>CreateDBCluster</a>.</p> <p>Type: String</p>',
      }),
  ),
  StorageType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Not applicable. Storage is managed by the DB Cluster.</p>',
        }),
    )
    .exactOptional(),
  TdeCredentialArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN from the key store with which to associate the instance for TDE encryption.',
        }),
    )
    .exactOptional(),
  TdeCredentialPassword: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The password for the given ARN from the key store in order to access the device.',
        }),
    )
    .exactOptional(),
  StorageEncrypted: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the DB instance is encrypted.</p> <p>Not applicable. The encryption for DB instances is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: false</p>',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon KMS key identifier for an encrypted DB instance.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB instance with the same Amazon account that owns the KMS encryption key used to encrypt the new DB instance, then you can use the KMS key alias instead of the ARN for the KM encryption key.</p> <p>Not applicable. The KMS key identifier is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>If the <code>StorageEncrypted</code> parameter is true, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon Neptune will use your default encryption key. Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p>',
        }),
    )
    .exactOptional(),
  Domain: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Specify the Active Directory Domain to create the instance in.' }),
    )
    .exactOptional(),
  CopyTagsToSnapshot: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        }),
    )
    .exactOptional(),
  MonitoringInterval: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        }),
    )
    .exactOptional(),
  MonitoringRoleArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        }),
    )
    .exactOptional(),
  DomainIAMRoleName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specify the name of the IAM role to be used when making API calls to the Directory Service.',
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
            '<p>A value that specifies the order in which an Read Replica is promoted to the primary instance after a failure of the existing primary instance. </p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        }),
    )
    .exactOptional(),
  Timezone: z
    .intersection(StringSchema, z.any().meta({ description: 'The time zone of the DB instance.' }))
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'Not supported by Neptune (ignored).' }),
    )
    .exactOptional(),
  EnablePerformanceInsights: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  PerformanceInsightsKMSKeyId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  EnableCloudwatchLogsExports: z
    .intersection(
      LogTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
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
            '<p>A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.</p> <p>DB instances in a DB cluster can be deleted even when deletion protection is enabled in their parent DB cluster.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateDBInstanceMessage = z.infer<typeof CreateDBInstanceMessageSchema>

export const CreateDBParameterGroupMessageSchema = z.object({
  DBParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      }),
  ),
  DBParameterGroupFamily: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.',
      }),
  ),
  Description: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The description for the DB parameter group.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the new DB parameter group.' }),
    )
    .exactOptional(),
})

export type CreateDBParameterGroupMessage = z.infer<typeof CreateDBParameterGroupMessageSchema>

export const SubnetIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = z.object({
  DBSubnetGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
      }),
  ),
  DBSubnetGroupDescription: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The description for the DB subnet group.' }),
  ),
  SubnetIds: z.intersection(
    SubnetIdentifierListSchema,
    z.any().meta({ description: 'The EC2 Subnet IDs for the DB subnet group.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the new DB subnet group.' }),
    )
    .exactOptional(),
})

export type CreateDBSubnetGroupMessage = z.infer<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = z.object({
  SubscriptionName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the subscription.</p> <p>Constraints: The name must be less than 255 characters.</p>',
      }),
  ),
  SnsTopicArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
      }),
  ),
  SourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> </p>',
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
            ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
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
            "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIds are supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>",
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
            ' A Boolean value; set to <b>true</b> to activate the subscription, set to <b>false</b> to create the subscription but not active it.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be applied to the new event subscription.' }),
    )
    .exactOptional(),
})

export type CreateEventSubscriptionMessage = z.infer<typeof CreateEventSubscriptionMessageSchema>

export const CreateGlobalClusterMessageSchema = z.object({
  GlobalClusterIdentifier: z.intersection(
    GlobalClusterIdentifierSchema,
    z.any().meta({ description: 'The cluster identifier of the new global database cluster.' }),
  ),
  SourceDBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '(<i>Optional</i>) The Amazon Resource Name (ARN) of an existing Neptune DB cluster to use as the primary cluster of the new global database.',
        }),
    )
    .exactOptional(),
  Engine: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database engine to be used in the global database.</p> <p>Valid values: <code>neptune</code> </p>',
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
            '<p>The Neptune engine version to be used by the global database.</p> <p>Valid values: <code>1.2.0.0</code> or above.</p>',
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
            "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
        }),
    )
    .exactOptional(),
  StorageEncrypted: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description: 'The storage encryption setting for the new global database cluster.',
        }),
    )
    .exactOptional(),
})

export type CreateGlobalClusterMessage = z.infer<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterEndpointMessageSchema = z.object({
  DBClusterEndpointIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier associated with the custom endpoint. This parameter is stored as a lowercase string.',
      }),
  ),
})

export type DeleteDBClusterEndpointMessage = z.infer<typeof DeleteDBClusterEndpointMessageSchema>

export const DeleteDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The DB cluster identifier for the DB cluster to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing DBClusterIdentifier.</p> </li> </ul>",
      }),
  ),
  SkipFinalSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p> Determines whether a final DB cluster snapshot is created before the DB cluster is deleted. If <code>true</code> is specified, no DB cluster snapshot is created. If <code>false</code> is specified, a DB cluster snapshot is created before the DB cluster is deleted.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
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
            '<p> The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>.</p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteDBClusterMessage = z.infer<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = z.object({
  DBClusterParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Cannot be associated with any DB clusters.</p> </li> </ul>",
      }),
  ),
})

export type DeleteDBClusterParameterGroupMessage = z.infer<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = z.object({
  DBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
      }),
  ),
})

export type DeleteDBClusterSnapshotMessage = z.infer<typeof DeleteDBClusterSnapshotMessageSchema>

export const DeleteDBInstanceMessageSchema = z.object({
  DBInstanceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The DB instance identifier for the DB instance to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB instance.</p> </li> </ul>",
      }),
  ),
  SkipFinalSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p> Determines whether a final DB snapshot is created before the DB instance is deleted. If <code>true</code> is specified, no DBSnapshot is created. If <code>false</code> is specified, a DB snapshot is created before the DB instance is deleted.</p> <p>Note that when a DB instance is in a failure state and has a status of 'failed', 'incompatible-restore', or 'incompatible-network', it can only be deleted when the SkipFinalSnapshot parameter is set to \"true\".</p> <p>Specify <code>true</code> when deleting a Read Replica.</p> <note> <p>The FinalDBSnapshotIdentifier parameter must be specified if SkipFinalSnapshot is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>",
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
            '<p> The DBSnapshotIdentifier of the new DBSnapshot created when SkipFinalSnapshot is set to <code>false</code>.</p> <note> <p>Specifying this parameter and also setting the SkipFinalShapshot parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Cannot be specified when deleting a Read Replica.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteDBInstanceMessage = z.infer<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBParameterGroupMessageSchema = z.object({
  DBParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Cannot be associated with any DB instances</p> </li> </ul>",
      }),
  ),
})

export type DeleteDBParameterGroupMessage = z.infer<typeof DeleteDBParameterGroupMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = z.object({
  DBSubnetGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
  ),
})

export type DeleteDBSubnetGroupMessage = z.infer<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = z.object({
  SubscriptionName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the event notification subscription you want to delete.' }),
  ),
})

export type DeleteEventSubscriptionMessage = z.infer<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteGlobalClusterMessageSchema = z.object({
  GlobalClusterIdentifier: z.intersection(
    GlobalClusterIdentifierSchema,
    z
      .any()
      .meta({
        description: 'The cluster identifier of the global database cluster being deleted.',
      }),
  ),
})

export type DeleteGlobalClusterMessage = z.infer<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = z.array(z.intersection(FilterSchema, z.any()))

export type FilterList = z.infer<typeof FilterListSchema>

export const DescribeDBClusterEndpointsMessageSchema = z.object({
  DBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
    )
    .exactOptional(),
  DBClusterEndpointIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the endpoint to describe. This parameter is stored as a lowercase string.',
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
            'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. ',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDBClusterEndpointsMessage = z.infer<
  typeof DescribeDBClusterEndpointsMessageSchema
>

export const DescribeDBClusterParameterGroupsMessageSchema = z.object({
  DBClusterParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a specific DB cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBClusterParameterGroupsMessage = z.infer<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = z.object({
  DBClusterParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of a specific DB cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
      }),
  ),
  Source: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDBClusterParametersMessage = z.infer<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = z.object({
  DBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the DB cluster snapshot to describe the attributes for.',
      }),
  ),
})

export type DescribeDBClusterSnapshotAttributesMessage = z.infer<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = z.object({
  DBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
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
            "<p>A specific DB cluster snapshot identifier to describe. This parameter can't be used in conjunction with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBClusterSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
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
            "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon Neptune for my Amazon account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public DB cluster snapshots with these results by setting the <code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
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
            '<p>True to include shared manual DB cluster snapshots from other Amazon accounts that this Amazon account has been given permission to copy or restore, and otherwise false. The default is <code>false</code>.</p> <p>You can give an Amazon account permission to restore a manual DB cluster snapshot from another Amazon account by the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
            '<p>True to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon account, and otherwise false. The default is <code>false</code>. The default is false.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeDBClusterSnapshotsMessage = z.infer<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = z.object({
  DBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The user-supplied DB cluster identifier. If this parameter is specified, information from only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBClusterIdentifier.</p> </li> </ul>",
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
            '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB clusters created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB clusters are returned, you could use the following command:</p>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <a>DescribeDBClusters</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBClustersMessage = z.infer<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = z.object({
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
            '<p>The database engine version to return.</p> <p>Example: <code>5.1.49</code> </p>',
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
            '<p>The name of a specific DB parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBParameterGroupFamily.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(FilterListSchema, z.any().meta({ description: 'Not currently supported.' }))
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p> The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so that the following results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
            'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.',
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
            'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBEngineVersionsMessage = z.infer<typeof DescribeDBEngineVersionsMessageSchema>

export const DescribeDBInstancesMessageSchema = z.object({
  DBInstanceIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The user-supplied instance identifier. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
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
            '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB instances created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB instances are returned, you could use the following command:</p>',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBInstancesMessage = z.infer<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBParameterGroupsMessageSchema = z.object({
  DBParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeDBParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBParameterGroupsMessage = z.infer<
  typeof DescribeDBParameterGroupsMessageSchema
>

export const DescribeDBParametersMessageSchema = z.object({
  DBParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
  ),
  Source: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameter types to return.</p> <p>Default: All parameter types returned</p> <p>Valid Values: <code>user | system | engine-default</code> </p>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeDBParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBParametersMessage = z.infer<typeof DescribeDBParametersMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = z.object({
  DBSubnetGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB subnet group to return details for.' }),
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDBSubnetGroupsMessage = z.infer<typeof DescribeDBSubnetGroupsMessageSchema>

export const DescribeEngineDefaultClusterParametersMessageSchema = z.object({
  DBParameterGroupFamily: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the DB cluster parameter group family to return engine parameter information for.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEngineDefaultClusterParametersMessage = z.infer<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = z.object({
  DBParameterGroupFamily: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DB parameter group family.' }),
  ),
  Filters: z
    .intersection(FilterListSchema, z.any().meta({ description: 'Not currently supported.' }))
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEngineDefaultParametersMessage = z.infer<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = z.object({
  SourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of source that is generating the events.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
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

export type DescribeEventCategoriesMessage = z.infer<typeof DescribeEventCategoriesMessageSchema>

export const DescribeEventSubscriptionsMessageSchema = z.object({
  SubscriptionName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the event notification subscription you want to describe.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
})

export type DescribeEventSubscriptionsMessage = z.infer<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = z.object({
  SourceIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIdentifier is supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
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
            '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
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
            '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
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
            'A list of event categories that trigger notifications for a event notification subscription.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = z.object({
  GlobalClusterIdentifier: z
    .intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user-supplied DB cluster identifier. If this parameter is specified, only information about the specified DB cluster is returned. This parameter is not case-sensitive.</p> <p>Constraints: If supplied, must match an existing DB cluster identifier.</p>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination marker token is included in the response that you can use to retrieve the remaining results.</p> <p>Default: <code>100</code> </p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            '(<i>Optional</i>) A pagination token returned by a previous call to <code>DescribeGlobalClusters</code>. If this parameter is specified, the response will only include records beyond the marker, up to the number specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeGlobalClustersMessage = z.infer<typeof DescribeGlobalClustersMessageSchema>

export const DescribeOrderableDBInstanceOptionsMessageSchema = z.object({
  Engine: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the engine to retrieve DB instance options for.' }),
  ),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The engine version filter value. Specify this parameter to show only the available offerings matching the specified engine version.',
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
            'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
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
            'The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.',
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
            'The VPC filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
    )
    .exactOptional(),
})

export type DescribeOrderableDBInstanceOptionsMessage = z.infer<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = z.object({
  ResourceIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The ARN of a resource to return pending maintenance actions for.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list will only include pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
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
            ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribePendingMaintenanceActionsMessage = z.infer<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const DescribeValidDBInstanceModificationsMessageSchema = z.object({
  DBInstanceIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The customer identifier or the ARN of your DB instance.' }),
  ),
})

export type DescribeValidDBInstanceModificationsMessage = z.infer<
  typeof DescribeValidDBInstanceModificationsMessageSchema
>

export const FailoverDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A DB cluster identifier to force a failover for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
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
            '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Read Replica in the DB cluster. For example, <code>mydbcluster-replica1</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type FailoverDBClusterMessage = z.infer<typeof FailoverDBClusterMessageSchema>

export const FailoverGlobalClusterMessageSchema = z.object({
  GlobalClusterIdentifier: z.intersection(
    GlobalClusterIdentifierSchema,
    z
      .any()
      .meta({
        description:
          "<p>Identifier of the Neptune global database that should be failed over. The identifier is the unique key assigned by the user when the Neptune global database was created. In other words, it's the name of the global database that you want to fail over.</p> <p>Constraints: Must match the identifier of an existing Neptune global database.</p>",
      }),
  ),
  TargetDbClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to primary for the global database.',
      }),
  ),
})

export type FailoverGlobalClusterMessage = z.infer<typeof FailoverGlobalClusterMessageSchema>

export const KeyListSchema = z.array(StringSchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Neptune resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
  ),
  Filters: z
    .intersection(
      FilterListSchema,
      z.any().meta({ description: 'This parameter is not currently supported.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterEndpointMessageSchema = z.object({
  DBClusterEndpointIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the endpoint to modify. This parameter is stored as a lowercase string.',
      }),
  ),
  EndpointType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
    )
    .exactOptional(),
  StaticMembers: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
    )
    .exactOptional(),
  ExcludedMembers: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
    )
    .exactOptional(),
})

export type ModifyDBClusterEndpointMessage = z.infer<typeof ModifyDBClusterEndpointMessageSchema>

export const ModifyDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB cluster identifier for the cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      }),
  ),
  NewDBClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>The first character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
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
            '<p>A value that specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is set to <code>false</code>, changes to the DB cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter only affects <code>NewDBClusterIdentifier</code> values. If you set the <code>ApplyImmediately</code> parameter value to false, then changes to <code>NewDBClusterIdentifier</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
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
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DBClusterParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the DB cluster parameter group to use for the DB cluster.',
        }),
    )
    .exactOptional(),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({ description: 'A list of VPC security groups that the DB cluster will belong to.' }),
    )
    .exactOptional(),
  Port: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port number on which the DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        }),
    )
    .exactOptional(),
  MasterUserPassword: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  OptionGroupName: z
    .intersection(StringSchema, z.any().meta({ description: ' <i>Not supported by Neptune.</i> ' }))
    .exactOptional(),
  PreferredBackupWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
    )
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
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
            'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.',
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
            '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to true.</p> <p>For a list of valid engine versions, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html">Engine Releases for Amazon Neptune</a>, or call <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.</p>',
        }),
    )
    .exactOptional(),
  AllowMajorVersionUpgrade: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that indicates whether upgrades between different major versions are allowed.</p> <p>Constraints: You must set the allow-major-version-upgrade flag when providing an <code>EngineVersion</code> parameter that uses a different major version than the DB cluster's current version.</p>",
        }),
    )
    .exactOptional(),
  DBInstanceParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB parameter group to apply to all instances of the DB cluster. </p> <note> <p>When you apply a parameter group using <code>DBInstanceParameterGroupName</code>, parameter changes aren't applied during the next maintenance window but instead are applied immediately.</p> </note> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as the target DB cluster version.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is only valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter.</p> </li> </ul>",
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
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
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
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        }),
    )
    .exactOptional(),
  ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
})

export type ModifyDBClusterMessage = z.infer<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = z.object({
  DBClusterParameterGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DB cluster parameter group to modify.' }),
  ),
  Parameters: z.intersection(
    ParametersListSchema,
    z
      .any()
      .meta({ description: 'A list of parameters in the DB cluster parameter group to modify.' }),
  ),
})

export type ModifyDBClusterParameterGroupMessage = z.infer<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = z.object({
  DBClusterSnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The identifier for the DB cluster snapshot to modify the attributes for.',
      }),
  ),
  AttributeName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p>',
      }),
  ),
  ValuesToAdd: z
    .intersection(
      AttributeValueListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts.</p>",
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
            '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account identifiers, or <code>all</code> to remove authorization for any Amazon account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
        }),
    )
    .exactOptional(),
})

export type ModifyDBClusterSnapshotAttributeMessage = z.infer<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = z.object({
  DBInstanceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      }),
  ),
  AllocatedStorage: z
    .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  DBInstanceClass: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>',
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
            '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you specify <code>true</code> for the <code>ApplyImmediately</code> parameter.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetGroup</code> </p>',
        }),
    )
    .exactOptional(),
  DBSecurityGroups: z
    .intersection(
      DBSecurityGroupNameListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DBSecurityGroups.</p> </li> </ul>",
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
            '<p>A list of EC2 VPC security groups to authorize on this DB instance. This change is asynchronously applied as soon as possible.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VpcSecurityGroupIds.</p> </li> </ul>',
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
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance.</p> <p> If this parameter is set to <code>false</code>, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot.</p> <p>Default: <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  MasterUserPassword: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  DBParameterGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB parameter group to apply to the DB instance. Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. The db instance will NOT be rebooted automatically and the parameter changes will NOT be applied during the next maintenance window.</p> <p>Default: Uses existing setting</p> <p>Constraints: The DB parameter group must be in the same DB parameter group family as this DB instance.</p>",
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
            '<p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: Uses existing setting</p>',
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
            '<p> The daily time range during which automated backups are created if automated backups are enabled.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format hh24:mi-hh24:mi</p> </li> <li> <p>Must be in Universal Time Coordinated (UTC)</p> </li> <li> <p>Must not conflict with the preferred maintenance window</p> </li> <li> <p>Must be at least 30 minutes</p> </li> </ul>',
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
            "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter will cause a reboot of the DB instance. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>",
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
            "Specifies if the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.",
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
            'The version number of the database engine to upgrade to. Currently, setting this parameter has no effect. To upgrade your database engine to the most recent release, use the <a>ApplyPendingMaintenanceAction</a> API.',
        }),
    )
    .exactOptional(),
  AllowMajorVersionUpgrade: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Indicates that major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.",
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
            " Indicates that minor version upgrades are applied automatically to the DB instance during the maintenance window. Changing this parameter doesn't result in an outage except in the following case and the change is asynchronously applied as soon as possible. An outage will result if this parameter is set to <code>true</code> during the maintenance window, and a newer minor version is available, and Neptune has enabled auto patching for that engine version.",
        }),
    )
    .exactOptional(),
  LicenseModel: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported by Neptune.' }))
    .exactOptional(),
  Iops: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            "<p>The new Provisioned IOPS (I/O operations per second) value for the instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>",
        }),
    )
    .exactOptional(),
  OptionGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  NewDBInstanceIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The new DB instance identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot will occur immediately if you set <code>Apply Immediately</code> to true, or will occur during the next maintenance window if <code>Apply Immediately</code> to false. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        }),
    )
    .exactOptional(),
  StorageType: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported.' }))
    .exactOptional(),
  TdeCredentialArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN from the key store with which to associate the instance for TDE encryption.',
        }),
    )
    .exactOptional(),
  TdeCredentialPassword: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The password for the given ARN from the key store in order to access the device.',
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
  Domain: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported.' }))
    .exactOptional(),
  CopyTagsToSnapshot: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        }),
    )
    .exactOptional(),
  MonitoringInterval: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        }),
    )
    .exactOptional(),
  DBPortNumber: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>Your database will restart when you change the <code>DBPortNumber</code> value regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p> Default: <code>8182</code> </p>',
        }),
    )
    .exactOptional(),
  PubliclyAccessible: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: 'This flag should no longer be used.', deprecated: true }),
    )
    .exactOptional(),
  MonitoringRoleArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        }),
    )
    .exactOptional(),
  DomainIAMRoleName: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported' }))
    .exactOptional(),
  PromotionTier: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        }),
    )
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>You can enable IAM database authentication for the following database engines</p> <p>Not applicable. Mapping Amazon IAM accounts to database accounts is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  EnablePerformanceInsights: z
    .intersection(
      BooleanOptionalSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  PerformanceInsightsKMSKeyId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  CloudwatchLogsExportConfiguration: z
    .intersection(
      CloudwatchLogsExportConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.',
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
            'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
        }),
    )
    .exactOptional(),
})

export type ModifyDBInstanceMessage = z.infer<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBParameterGroupMessageSchema = z.object({
  DBParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
  ),
  Parameters: z.intersection(
    ParametersListSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of parameter names, values, and the apply method for the parameter update. At least one parameter name, value, and apply method must be supplied; subsequent arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the immediate value with dynamic parameters only. You can use the pending-reboot value for both dynamic and static parameters, and changes are applied when you reboot the DB instance without failover.</p> </note>',
      }),
  ),
})

export type ModifyDBParameterGroupMessage = z.infer<typeof ModifyDBParameterGroupMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = z.object({
  DBSubnetGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
  ),
  DBSubnetGroupDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the DB subnet group.' }),
    )
    .exactOptional(),
  SubnetIds: z.intersection(
    SubnetIdentifierListSchema,
    z.any().meta({ description: 'The EC2 subnet IDs for the DB subnet group.' }),
  ),
})

export type ModifyDBSubnetGroupMessage = z.infer<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = z.object({
  SubscriptionName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the event notification subscription.' }),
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
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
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
            ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description: ' A Boolean value; set to <b>true</b> to activate the subscription.',
        }),
    )
    .exactOptional(),
})

export type ModifyEventSubscriptionMessage = z.infer<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyGlobalClusterMessageSchema = z.object({
  GlobalClusterIdentifier: z.intersection(
    GlobalClusterIdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB cluster identifier for the global cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints: Must match the identifier of an existing global database cluster.</p>',
      }),
  ),
  NewGlobalClusterIdentifier: z
    .intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "<p>A new cluster identifier to assign to the global database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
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
            'Indicates whether the global database has deletion protection enabled. The global database cannot be deleted when deletion protection is enabled.',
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
            '<p>The version number of the database engine to which you want to upgrade. Changing this parameter will result in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>To list all of the available Neptune engine versions, use the following command:</p>',
        }),
    )
    .exactOptional(),
  AllowMajorVersionUpgrade: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that indicates whether major version upgrades are allowed.</p> <p>Constraints: You must allow major version upgrades if you specify a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version, so you will need to apply any custom parameter groups after completing the upgrade.</p>",
        }),
    )
    .exactOptional(),
})

export type ModifyGlobalClusterMessage = z.infer<typeof ModifyGlobalClusterMessageSchema>

export const PromoteReadReplicaDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'Not supported.' }),
  ),
})

export type PromoteReadReplicaDBClusterMessage = z.infer<
  typeof PromoteReadReplicaDBClusterMessageSchema
>

export const RebootDBInstanceMessageSchema = z.object({
  DBInstanceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      }),
  ),
  ForceFailover: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            "<p> When <code>true</code>, the reboot is conducted through a MultiAZ failover.</p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for MultiAZ.</p>",
        }),
    )
    .exactOptional(),
})

export type RebootDBInstanceMessage = z.infer<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = z.object({
  GlobalClusterIdentifier: z.intersection(
    GlobalClusterIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the Neptune global database from which to detach the specified Neptune DB cluster.',
      }),
  ),
  DbClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) identifying the cluster to be detached from the Neptune global database cluster.',
      }),
  ),
})

export type RemoveFromGlobalClusterMessage = z.infer<typeof RemoveFromGlobalClusterMessageSchema>

export const RemoveRoleFromDBClusterMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DB cluster to disassociate the IAM role from.' }),
  ),
  RoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      }),
  ),
  FeatureName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.',
        }),
    )
    .exactOptional(),
})

export type RemoveRoleFromDBClusterMessage = z.infer<typeof RemoveRoleFromDBClusterMessageSchema>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = z.object({
  SubscriptionName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the event notification subscription you want to remove a source identifier from.',
      }),
  ),
  SourceIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
      }),
  ),
})

export type RemoveSourceIdentifierFromSubscriptionMessage = z.infer<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Neptune resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
  ),
  TagKeys: z.intersection(
    KeyListSchema,
    z.any().meta({ description: 'The tag key (name) of the tag to be removed.' }),
  ),
})

export type RemoveTagsFromResourceMessage = z.infer<typeof RemoveTagsFromResourceMessageSchema>

export const ResetDBClusterParameterGroupMessageSchema = z.object({
  DBClusterParameterGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DB cluster parameter group to reset.' }),
  ),
  ResetAllParameters: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A value that is set to <code>true</code> to reset all parameters in the DB cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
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
            "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
        }),
    )
    .exactOptional(),
})

export type ResetDBClusterParameterGroupMessage = z.infer<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const ResetDBParameterGroupMessageSchema = z.object({
  DBParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
  ),
  ResetAllParameters: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether (<code>true</code>) or not (<code>false</code>) to reset all parameters in the DB parameter group to default values.</p> <p>Default: <code>true</code> </p>',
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
            '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ResetDBParameterGroupMessage = z.infer<typeof ResetDBParameterGroupMessageSchema>

export const RestoreDBClusterFromSnapshotMessageSchema = z.object({
  AvailabilityZones: z
    .intersection(
      AvailabilityZonesSchema,
      z
        .any()
        .meta({
          description:
            'Provides the list of EC2 Availability Zones that instances in the restored DB cluster can be created in.',
        }),
    )
    .exactOptional(),
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
      }),
  ),
  SnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul>',
      }),
  ),
  Engine: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p>',
      }),
  ),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The version of the database engine to use for the new DB cluster.' }),
    )
    .exactOptional(),
  Port: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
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
            '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
    )
    .exactOptional(),
  DatabaseName: z
    .intersection(StringSchema, z.any().meta({ description: 'Not supported.' }))
    .exactOptional(),
  OptionGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description: 'A list of VPC security groups that the new DB cluster will belong to.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the restored DB cluster.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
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
            'The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs.',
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
            '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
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
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the restored DB cluster that is created.</i> ',
        }),
    )
    .exactOptional(),
  ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
})

export type RestoreDBClusterFromSnapshotMessage = z.infer<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = z.object({
  DBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
      }),
  ),
  RestoreType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
        }),
    )
    .exactOptional(),
  SourceDBClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      }),
  ),
  RestoreToTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter is not provided</p> </li> <li> <p>Cannot be specified if <code>UseLatestRestorableTime</code> parameter is true</p> </li> <li> <p>Cannot be specified if <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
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
            '<p>A value that is set to <code>true</code> to restore the DB cluster to the latest restorable backup time, and <code>false</code> otherwise.</p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if <code>RestoreToTime</code> parameter is provided.</p>',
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
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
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
            '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
    )
    .exactOptional(),
  OptionGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' <i>(Not supported by Neptune)</i> ' }),
    )
    .exactOptional(),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({ description: 'A list of VPC security groups that the new DB cluster belongs to.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be applied to the restored DB cluster.' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different than the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that is not encrypted, then the restore request is rejected.</p>',
        }),
    )
    .exactOptional(),
  EnableIAMDatabaseAuthentication: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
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
            'The list of logs that the restored DB cluster is to export to CloudWatch Logs.',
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
            '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
        }),
    )
    .exactOptional(),
  ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
})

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
          'The DB cluster identifier of the Neptune DB cluster to be started. This parameter is stored as a lowercase string.',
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
          'The DB cluster identifier of the Neptune DB cluster to be stopped. This parameter is stored as a lowercase string.',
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

export const getActionAddRoleToDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    RoleArn: z.string(),
    FeatureName: z.string().exactOptional(),
    Action: z.literal('AddRoleToDBCluster'),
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

export const postActionAddRoleToDBClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('AddRoleToDBCluster'), Version: z.literal('2014-10-31') }),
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

export const getActionCopyDBParameterGroupHandler = defineHandler({
  query: z.object({
    SourceDBParameterGroupIdentifier: z.string(),
    TargetDBParameterGroupIdentifier: z.string(),
    TargetDBParameterGroupDescription: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CopyDBParameterGroup'),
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

export const postActionCopyDBParameterGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('CopyDBParameterGroup'), Version: z.literal('2014-10-31') }),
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
    CharacterSetName: z.string().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    DatabaseName: z.string().exactOptional(),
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
    OptionGroupName: z.string().exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    ReplicationSourceIdentifier: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    StorageEncrypted: z.stringbool().exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    PreSignedUrl: z.string().exactOptional(),
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    ServerlessV2ScalingConfiguration: z
      .object({
        MinCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
              }),
          )
          .exactOptional(),
        MaxCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
      })
      .exactOptional(),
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

export const getActionCreateDBClusterEndpointHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    DBClusterEndpointIdentifier: z.string(),
    EndpointType: z.string(),
    StaticMembers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    ExcludedMembers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateDBClusterEndpoint'),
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

export const postActionCreateDBClusterEndpointHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateDBClusterEndpoint'),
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
    DBName: z.string().exactOptional(),
    DBInstanceIdentifier: z.string(),
    AllocatedStorage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBInstanceClass: z.string(),
    Engine: z.string(),
    MasterUsername: z.string().exactOptional(),
    MasterUserPassword: z.string().exactOptional(),
    DBSecurityGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    AvailabilityZone: z.string().exactOptional(),
    DBSubnetGroupName: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    DBParameterGroupName: z.string().exactOptional(),
    BackupRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MultiAZ: z.stringbool().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    LicenseModel: z.string().exactOptional(),
    Iops: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    OptionGroupName: z.string().exactOptional(),
    CharacterSetName: z.string().exactOptional(),
    PubliclyAccessible: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    DBClusterIdentifier: z.string(),
    StorageType: z.string().exactOptional(),
    TdeCredentialArn: z.string().exactOptional(),
    TdeCredentialPassword: z.string().exactOptional(),
    StorageEncrypted: z.stringbool().exactOptional(),
    KmsKeyId: z.string().exactOptional(),
    Domain: z.string().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    MonitoringInterval: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    MonitoringRoleArn: z.string().exactOptional(),
    DomainIAMRoleName: z.string().exactOptional(),
    PromotionTier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Timezone: z.string().exactOptional(),
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
    EnablePerformanceInsights: z.stringbool().exactOptional(),
    PerformanceInsightsKMSKeyId: z.string().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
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

export const getActionCreateDBParameterGroupHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string(),
    DBParameterGroupFamily: z.string(),
    Description: z.string(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateDBParameterGroup'),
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

export const postActionCreateDBParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateDBParameterGroup'),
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

export const getActionDeleteDBClusterEndpointHandler = defineHandler({
  query: z.object({
    DBClusterEndpointIdentifier: z.string(),
    Action: z.literal('DeleteDBClusterEndpoint'),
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

export const postActionDeleteDBClusterEndpointHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteDBClusterEndpoint'),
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
    SkipFinalSnapshot: z.stringbool().exactOptional(),
    FinalDBSnapshotIdentifier: z.string().exactOptional(),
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

export const getActionDeleteDBParameterGroupHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string(),
    Action: z.literal('DeleteDBParameterGroup'),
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

export const postActionDeleteDBParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteDBParameterGroup'),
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

export const getActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string().exactOptional(),
    DBClusterEndpointIdentifier: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
    Action: z.literal('DescribeDBClusterEndpoints'),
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

export const postActionDescribeDBClusterEndpointsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBClusterEndpoints'),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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

export const getActionDescribeDBParameterGroupsHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
    Action: z.literal('DescribeDBParameterGroups'),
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

export const postActionDescribeDBParameterGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBParameterGroups'),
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

export const getActionDescribeDBParametersHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string(),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
    Action: z.literal('DescribeDBParameters'),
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

export const postActionDescribeDBParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDBParameters'),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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

export const getActionDescribeEngineDefaultParametersHandler = defineHandler({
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
    Action: z.literal('DescribeEngineDefaultParameters'),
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

export const postActionDescribeEngineDefaultParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEngineDefaultParameters'),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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

export const getActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: z.object({
    DBInstanceIdentifier: z.string(),
    Action: z.literal('DescribeValidDBInstanceModifications'),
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

export const postActionDescribeValidDBInstanceModificationsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeValidDBInstanceModifications'),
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

export const getActionFailoverGlobalClusterHandler = defineHandler({
  query: z.object({
    GlobalClusterIdentifier: z
      .string()
      .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
      .min(1)
      .max(255),
    TargetDbClusterIdentifier: z.string(),
    Action: z.literal('FailoverGlobalCluster'),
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

export const postActionFailoverGlobalClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('FailoverGlobalCluster'), Version: z.literal('2014-10-31') }),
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
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z.any().meta({ description: 'This parameter is not currently supported.' }),
                ),
              })
              .meta({ description: 'This type is not currently supported.' }),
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
    OptionGroupName: z.string().exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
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
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
      })
      .exactOptional(),
    EngineVersion: z.string().exactOptional(),
    AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
    DBInstanceParameterGroupName: z.string().exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    ServerlessV2ScalingConfiguration: z
      .object({
        MinCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
              }),
          )
          .exactOptional(),
        MaxCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
      })
      .exactOptional(),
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

export const getActionModifyDBClusterEndpointHandler = defineHandler({
  query: z.object({
    DBClusterEndpointIdentifier: z.string(),
    EndpointType: z.string().exactOptional(),
    StaticMembers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    ExcludedMembers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    Action: z.literal('ModifyDBClusterEndpoint'),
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

export const postActionModifyDBClusterEndpointHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyDBClusterEndpoint'),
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
                  z.any().meta({ description: 'Specifies the engine specific parameters type.' }),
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
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            .meta({ description: 'Specifies a parameter.' }),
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
    AllocatedStorage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBInstanceClass: z.string().exactOptional(),
    DBSubnetGroupName: z.string().exactOptional(),
    DBSecurityGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ApplyImmediately: z.stringbool().exactOptional(),
    MasterUserPassword: z.string().exactOptional(),
    DBParameterGroupName: z.string().exactOptional(),
    BackupRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PreferredBackupWindow: z.string().exactOptional(),
    PreferredMaintenanceWindow: z.string().exactOptional(),
    MultiAZ: z.stringbool().exactOptional(),
    EngineVersion: z.string().exactOptional(),
    AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
    AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
    LicenseModel: z.string().exactOptional(),
    Iops: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    OptionGroupName: z.string().exactOptional(),
    NewDBInstanceIdentifier: z.string().exactOptional(),
    StorageType: z.string().exactOptional(),
    TdeCredentialArn: z.string().exactOptional(),
    TdeCredentialPassword: z.string().exactOptional(),
    CACertificateIdentifier: z.string().exactOptional(),
    Domain: z.string().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    MonitoringInterval: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    DBPortNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PubliclyAccessible: z.stringbool().exactOptional(),
    MonitoringRoleArn: z.string().exactOptional(),
    DomainIAMRoleName: z.string().exactOptional(),
    PromotionTier: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
    EnablePerformanceInsights: z.stringbool().exactOptional(),
    PerformanceInsightsKMSKeyId: z.string().exactOptional(),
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
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
      })
      .exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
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

export const getActionModifyDBParameterGroupHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string(),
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
                  z.any().meta({ description: 'Specifies the engine specific parameters type.' }),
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
                        ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
            .meta({ description: 'Specifies a parameter.' }),
          z.any(),
        ),
      ),
    ),
    Action: z.literal('ModifyDBParameterGroup'),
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

export const postActionModifyDBParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyDBParameterGroup'),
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
    EngineVersion: z.string().exactOptional(),
    AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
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

export const getActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    Action: z.literal('PromoteReadReplicaDBCluster'),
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

export const postActionPromoteReadReplicaDBClusterHandler = defineHandler({
  query: z.object({
    Action: z.literal('PromoteReadReplicaDBCluster'),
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

export const getActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: z.object({
    DBClusterIdentifier: z.string(),
    RoleArn: z.string(),
    FeatureName: z.string().exactOptional(),
    Action: z.literal('RemoveRoleFromDBCluster'),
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

export const postActionRemoveRoleFromDBClusterHandler = defineHandler({
  query: z.object({
    Action: z.literal('RemoveRoleFromDBCluster'),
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
                    z.any().meta({ description: 'Specifies the engine specific parameters type.' }),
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
                          ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
              .meta({ description: 'Specifies a parameter.' }),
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

export const getActionResetDBParameterGroupHandler = defineHandler({
  query: z.object({
    DBParameterGroupName: z.string(),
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
                    z.any().meta({ description: 'Specifies the engine specific parameters type.' }),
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
                          ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
              .meta({ description: 'Specifies a parameter.' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Action: z.literal('ResetDBParameterGroup'),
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

export const postActionResetDBParameterGroupHandler = defineHandler({
  query: z.object({ Action: z.literal('ResetDBParameterGroup'), Version: z.literal('2014-10-31') }),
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
    DatabaseName: z.string().exactOptional(),
    OptionGroupName: z.string().exactOptional(),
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
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DBClusterParameterGroupName: z.string().exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    CopyTagsToSnapshot: z.stringbool().exactOptional(),
    ServerlessV2ScalingConfiguration: z
      .object({
        MinCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
              }),
          )
          .exactOptional(),
        MaxCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
      })
      .exactOptional(),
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
    OptionGroupName: z.string().exactOptional(),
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
    EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
    EnableCloudwatchLogsExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    DBClusterParameterGroupName: z.string().exactOptional(),
    DeletionProtection: z.stringbool().exactOptional(),
    ServerlessV2ScalingConfiguration: z
      .object({
        MinCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
              }),
          )
          .exactOptional(),
        MaxCapacity: z
          .intersection(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z
              .any()
              .meta({
                description:
                  'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
      })
      .exactOptional(),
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
