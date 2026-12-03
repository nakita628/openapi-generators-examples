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

export const DBClusterNotFoundFaultSchema = Type.Any({ ref: 'DBClusterNotFoundFault' })

export type DBClusterNotFoundFault = Static<typeof DBClusterNotFoundFaultSchema>

export const DBClusterRoleAlreadyExistsFaultSchema = Type.Any({
  ref: 'DBClusterRoleAlreadyExistsFault',
})

export type DBClusterRoleAlreadyExistsFault = Static<typeof DBClusterRoleAlreadyExistsFaultSchema>

export const InvalidDBClusterStateFaultSchema = Type.Any({ ref: 'InvalidDBClusterStateFault' })

export type InvalidDBClusterStateFault = Static<typeof InvalidDBClusterStateFaultSchema>

export const DBClusterRoleQuotaExceededFaultSchema = Type.Any({
  ref: 'DBClusterRoleQuotaExceededFault',
})

export type DBClusterRoleQuotaExceededFault = Static<typeof DBClusterRoleQuotaExceededFaultSchema>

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
            'The Amazon customer account associated with the event notification subscription.',
        }),
      ]),
    ),
    CustSubscriptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The event notification subscription Id.' }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The topic ARN of the event notification subscription.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that Neptune no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
        }),
      ]),
    ),
    SubscriptionCreationTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the event notification subscription was created.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source type for the event notification subscription.' }),
      ]),
    ),
    SourceIdsList: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({ description: 'A list of source IDs for the event notification subscription.' }),
      ]),
    ),
    EventCategoriesList: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description: 'A list of event categories for the event notification subscription.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating if the subscription is enabled. True indicates the subscription is enabled.',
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
    description:
      'Contains the results of a successful invocation of the <a>DescribeEventSubscriptions</a> action.',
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
            "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description: 'Metadata assigned to an Amazon Neptune resource consisting of a key-value pair.',
  },
)

export type Tag = Static<typeof TagSchema>

export const DBInstanceNotFoundFaultSchema = Type.Any({ ref: 'DBInstanceNotFoundFault' })

export type DBInstanceNotFoundFault = Static<typeof DBInstanceNotFoundFaultSchema>

export const DBSnapshotNotFoundFaultSchema = Type.Any({ ref: 'DBSnapshotNotFoundFault' })

export type DBSnapshotNotFoundFault = Static<typeof DBSnapshotNotFoundFaultSchema>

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
            'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <a>ApplyPendingMaintenanceAction</a> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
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
        Type.Any({ description: 'The ARN of the resource that has pending maintenance actions.' }),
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
    description: 'Describes the pending maintenance actions for a resource.',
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

export const DBClusterParameterGroupSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the name of the DB cluster parameter group.' }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the name of the DB parameter group family that this DB cluster parameter group is compatible with.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the customer-specified description for this DB cluster parameter group.',
        }),
      ]),
    ),
    DBClusterParameterGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the DB cluster parameter group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterParameterGroup',
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBClusterParameterGroups</a> action.</p>',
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
            'Provides the list of EC2 Availability Zones that instances in the DB cluster snapshot can be restored in.',
        }),
      ]),
    ),
    DBClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing snapshot.</p> <p>After you restore a DB cluster using a <code>DBClusterSnapshotIdentifier</code>, you must specify the same <code>DBClusterSnapshotIdentifier</code> for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed.</p> <p>However, if you don't specify the <code>DBClusterSnapshotIdentifier</code>, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the snapshot specified by the <code>DBClusterSnapshotIdentifier</code>, and the original DB cluster is deleted.</p>",
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created from.',
        }),
      ]),
    ),
    SnapshotCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the name of the database engine.' }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Specifies the allocated storage size in gibibytes (GiB).' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the status of this DB cluster snapshot.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the port that the DB cluster was listening on at the time of the snapshot.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the VPC ID associated with the DB cluster snapshot.' }),
      ]),
    ),
    ClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the version of the database engine for this DB cluster snapshot.',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the license model information for this DB cluster snapshot.',
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the type of the DB cluster snapshot.' }),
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
        Type.Any({ description: 'Specifies whether the DB cluster snapshot is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster snapshot.',
        }),
      ]),
    ),
    DBClusterSnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB cluster snapshot.' }),
      ]),
    ),
    SourceDBClusterSnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource Name (ARN) for the source DB cluster snapshot, otherwise, a null value.',
        }),
      ]),
    ),
    IAMDatabaseAuthenticationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshot',
    description:
      '<p>Contains the details for an Amazon Neptune DB cluster snapshot</p> <p>This data type is used as a response element in the <a>DescribeDBClusterSnapshots</a> action.</p>',
  },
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

export const DBParameterGroupSchema = Type.Object(
  {
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the name of the DB parameter group.' }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Provides the name of the DB parameter group family that this DB parameter group is compatible with.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the customer-specified description for this DB parameter group.',
        }),
      ]),
    ),
    DBParameterGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'DBParameterGroup',
    description:
      '<p>Contains the details of an Amazon Neptune DB parameter group.</p> <p>This data type is used as a response element in the <a>DescribeDBParameterGroups</a> action.</p>',
  },
)

export type DBParameterGroup = Static<typeof DBParameterGroupSchema>

export const CopyDBParameterGroupResultSchema = Type.Object(
  { DBParameterGroup: Type.Optional(DBParameterGroupSchema) },
  { ref: 'CopyDBParameterGroupResult' },
)

export type CopyDBParameterGroupResult = Static<typeof CopyDBParameterGroupResultSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const DBClusterOptionGroupStatusSchema = Type.Object(
  {
    DBClusterOptionGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
  },
  { ref: 'DBClusterOptionGroupStatus', description: 'Not supported by Neptune.' },
)

export type DBClusterOptionGroupStatus = Static<typeof DBClusterOptionGroupStatusSchema>

export const DBClusterOptionGroupMembershipsSchema = Type.Array(
  Type.Intersect([DBClusterOptionGroupStatusSchema, Type.Any()]),
  { ref: 'DBClusterOptionGroupMemberships' },
)

export type DBClusterOptionGroupMemberships = Static<typeof DBClusterOptionGroupMembershipsSchema>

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
          description: 'Specifies the instance identifier for this member of the DB cluster.',
        }),
      ]),
    ),
    IsClusterWriter: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Value that is <code>true</code> if the cluster member is the primary instance for the DB cluster and <code>false</code> otherwise.',
        }),
      ]),
    ),
    DBClusterParameterGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the status of the DB cluster parameter group for this member of the DB cluster.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterMember',
    description: 'Contains information about an instance that is part of a DB cluster.',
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
      'This data type is used as a response element for queries on VPC security group membership.',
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
            'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon services on your behalf.</p> </li> </ul>',
        }),
      ]),
    ),
    FeatureName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the feature associated with the Amazon Identity and Access Management (IAM) role. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterRole',
    description:
      'Describes an Amazon Identity and Access Management (IAM) role that is associated with a DB cluster.',
  },
)

export type DBClusterRole = Static<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = Type.Array(Type.Intersect([DBClusterRoleSchema, Type.Any()]), {
  ref: 'DBClusterRoles',
})

export type DBClusterRoles = Static<typeof DBClusterRolesSchema>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const LogTypeListSchema = Type.Array(StringSchema, { ref: 'LogTypeList' })

export type LogTypeList = Static<typeof LogTypeListSchema>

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
            'Log types that are in the process of being enabled. After they are enabled, these log types are exported to CloudWatch Logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingCloudwatchLogsExports',
    description:
      'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
  },
)

export type PendingCloudwatchLogsExports = Static<typeof PendingCloudwatchLogsExportsSchema>

export const ClusterPendingModifiedValuesSchema = Type.Object(
  {
    PendingCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        PendingCloudwatchLogsExportsSchema,
        Type.Any({
          description:
            'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The DBClusterIdentifier value for the DB cluster.' }),
      ]),
    ),
    IAMDatabaseAuthenticationEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database engine version.' })]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of days for which automatic DB snapshots are retained.',
        }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "The allocated storage size in gibibytes (GiB) for database engines. For Neptune, <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The Provisioned IOPS (I/O operations per second) value. This setting is only for non-Aurora Multi-AZ DB clusters.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterPendingModifiedValues',
    description:
      'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  },
)

export type ClusterPendingModifiedValues = Static<typeof ClusterPendingModifiedValuesSchema>

export const DoubleOptionalSchema = Type.Number({ ref: 'DoubleOptional' })

export type DoubleOptional = Static<typeof DoubleOptionalSchema>

export const ServerlessV2ScalingConfigurationInfoSchema = Type.Object(
  {
    MinCapacity: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerlessV2ScalingConfigurationInfo',
    description:
      '<p>Shows the scaling configuration for a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  },
)

export type ServerlessV2ScalingConfigurationInfo = Static<
  typeof ServerlessV2ScalingConfigurationInfoSchema
>

export const GlobalClusterIdentifierSchema = Type.String({
  ref: 'GlobalClusterIdentifier',
  pattern: '[A-Za-z][0-9A-Za-z-:._]*',
  minLength: 1,
  maxLength: 255,
})

export type GlobalClusterIdentifier = Static<typeof GlobalClusterIdentifierSchema>

export const DBClusterSchema = Type.Object(
  {
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            ' <code>AllocatedStorage</code> always returns 1, because Neptune DB cluster storage size is not fixed, but instead automatically adjusts as needed.',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Specifies the number of days for which automatic DB snapshots are retained.',
        }),
      ]),
    ),
    CharacterSetName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the name of the initial database of this DB cluster that was provided at create time, if one was specified when the DB cluster was created. This same name is returned for the life of the DB cluster.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
        }),
      ]),
    ),
    DBClusterParameterGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the name of the DB cluster parameter group for the DB cluster.',
        }),
      ]),
    ),
    DBSubnetGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies information on the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this DB cluster.' }),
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
            'Specifies the earliest time to which a database can be restored with point-in-time restore.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the connection endpoint for the primary instance of the DB cluster.',
        }),
      ]),
    ),
    ReaderEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Read Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Neptune distributes the connection requests among the Read Replicas in the DB cluster. This functionality can help balance your read workload across multiple Read Replicas in your DB cluster.</p> <p>If a failover occurs, and the Read Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Read Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the DB cluster has instances in multiple Availability Zones.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the name of the database engine to be used for this DB cluster.',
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
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    DBClusterOptionGroupMemberships: Type.Optional(
      Type.Intersect([
        DBClusterOptionGroupMembershipsSchema,
        Type.Any({ description: 'Not supported by Neptune.' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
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
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    ReadReplicaIdentifiers: Type.Optional(
      Type.Intersect([
        ReadReplicaIdentifierListSchema,
        Type.Any({
          description:
            'Contains one or more identifiers of the Read Replicas associated with this DB cluster.',
        }),
      ]),
    ),
    DBClusterMembers: Type.Optional(
      Type.Intersect([
        DBClusterMemberListSchema,
        Type.Any({ description: 'Provides the list of instances that make up the DB cluster.' }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({
          description: 'Provides a list of VPC security groups that the DB cluster belongs to.',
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
        Type.Any({ description: 'Specifies whether the DB cluster is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>StorageEncrypted</code> is true, the Amazon KMS key identifier for the encrypted DB cluster.',
        }),
      ]),
    ),
    DbClusterResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB cluster is accessed.',
        }),
      ]),
    ),
    DBClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB cluster.' }),
      ]),
    ),
    AssociatedRoles: Type.Optional(
      Type.Intersect([
        DBClusterRolesSchema,
        Type.Any({
          description:
            'Provides a list of the Amazon Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon services on your behalf.',
        }),
      ]),
    ),
    IAMDatabaseAuthenticationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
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
            'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        }),
      ]),
    ),
    EnabledCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that this DB cluster is configured to export to CloudWatch Logs.',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(
      Type.Intersect([
        ClusterPendingModifiedValuesSchema,
        Type.Any({
          description:
            'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Indicates whether or not the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
        }),
      ]),
    ),
    CrossAccountClone: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'If set to <code>true</code>, the DB cluster can be cloned across accounts.',
        }),
      ]),
    ),
    AutomaticRestartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Time at which the DB cluster will be automatically restarted.' }),
      ]),
    ),
    ServerlessV2ScalingConfiguration: Type.Optional(ServerlessV2ScalingConfigurationInfoSchema),
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBCluster',
    description:
      '<p>Contains the details of an Amazon Neptune DB cluster.</p> <p>This data type is used as a response element in the <a>DescribeDBClusters</a> action.</p>',
  },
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

export const InvalidDBInstanceStateFaultSchema = Type.Any({ ref: 'InvalidDBInstanceStateFault' })

export type InvalidDBInstanceStateFault = Static<typeof InvalidDBInstanceStateFaultSchema>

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

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const CreateDBClusterEndpointOutputSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterEndpointResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the endpoint.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
        }),
      ]),
    ),
    CustomEndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
      ]),
    ),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
    DBClusterEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDBClusterEndpointOutput',
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export type CreateDBClusterEndpointOutput = Static<typeof CreateDBClusterEndpointOutputSchema>

export const DBClusterEndpointQuotaExceededFaultSchema = Type.Any({
  ref: 'DBClusterEndpointQuotaExceededFault',
})

export type DBClusterEndpointQuotaExceededFault = Static<
  typeof DBClusterEndpointQuotaExceededFaultSchema
>

export const DBClusterEndpointAlreadyExistsFaultSchema = Type.Any({
  ref: 'DBClusterEndpointAlreadyExistsFault',
})

export type DBClusterEndpointAlreadyExistsFault = Static<
  typeof DBClusterEndpointAlreadyExistsFaultSchema
>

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
        Type.Any({ description: 'Specifies the DNS address of the DB instance.' }),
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
      '<p>Specifies a connection endpoint.</p> <p>For the data structure that represents Amazon Neptune DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const DBSecurityGroupMembershipSchema = Type.Object(
  {
    DBSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the DB security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the DB security group.' }),
      ]),
    ),
  },
  {
    ref: 'DBSecurityGroupMembership',
    description: 'Specifies membership in a designated DB security group.',
  },
)

export type DBSecurityGroupMembership = Static<typeof DBSecurityGroupMembershipSchema>

export const DBSecurityGroupMembershipListSchema = Type.Array(
  Type.Intersect([DBSecurityGroupMembershipSchema, Type.Any()]),
  { ref: 'DBSecurityGroupMembershipList' },
)

export type DBSecurityGroupMembershipList = Static<typeof DBSecurityGroupMembershipListSchema>

export const DBParameterGroupStatusSchema = Type.Object(
  {
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the DP parameter group.' }),
      ]),
    ),
    ParameterApplyStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of parameter updates.' })]),
    ),
  },
  {
    ref: 'DBParameterGroupStatus',
    description:
      '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <a>CreateDBInstance</a> </p> </li> <li> <p> <a>DeleteDBInstance</a> </p> </li> <li> <p> <a>ModifyDBInstance</a> </p> </li> <li> <p> <a>RebootDBInstance</a> </p> </li> </ul>',
  },
)

export type DBParameterGroupStatus = Static<typeof DBParameterGroupStatusSchema>

export const DBParameterGroupStatusListSchema = Type.Array(
  Type.Intersect([DBParameterGroupStatusSchema, Type.Any()]),
  { ref: 'DBParameterGroupStatusList' },
)

export type DBParameterGroupStatusList = Static<typeof DBParameterGroupStatusListSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the availability zone.' }),
      ]),
    ),
  },
  { ref: 'AvailabilityZone', description: 'Specifies an Availability Zone.' },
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
        Type.Any({ description: 'Specifies the EC2 Availability Zone that the subnet is in.' }),
      ]),
    ),
    SubnetStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the status of the subnet.' }),
      ]),
    ),
  },
  {
    ref: 'Subnet',
    description:
      '<p>Specifies a subnet.</p> <p> This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(Type.Intersect([SubnetSchema, Type.Any()]), {
  ref: 'SubnetList',
})

export type SubnetList = Static<typeof SubnetListSchema>

export const DBSubnetGroupSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the DB subnet group.' })]),
    ),
    DBSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the description of the DB subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the VpcId of the DB subnet group.' }),
      ]),
    ),
    SubnetGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the status of the DB subnet group.' }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({ description: ' Contains a list of <a>Subnet</a> elements.' }),
      ]),
    ),
    DBSubnetGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB subnet group.' }),
      ]),
    ),
  },
  {
    ref: 'DBSubnetGroup',
    description:
      '<p>Contains the details of an Amazon Neptune DB subnet group.</p> <p>This data type is used as a response element in the <a>DescribeDBSubnetGroups</a> action.</p>',
  },
)

export type DBSubnetGroup = Static<typeof DBSubnetGroupSchema>

export const PendingModifiedValuesSchema = Type.Object(
  {
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Contains the new <code>DBInstanceClass</code> for the DB instance that will be applied or is currently being applied.',
        }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            ' Contains the new <code>AllocatedStorage</code> size for the DB instance that will be applied or is currently being applied.',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Specifies the pending port for the DB instance.' }),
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
            'Indicates that the Single-AZ DB instance is to change to a Multi-AZ deployment.',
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
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Specifies the new Provisioned IOPS value for the DB instance that will be applied or is currently being applied.',
        }),
      ]),
    ),
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Contains the new <code>DBInstanceIdentifier</code> for the DB instance that will be applied or is currently being applied.',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the storage type to be associated with the DB instance.',
        }),
      ]),
    ),
    CACertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the identifier of the CA certificate for the DB instance.',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new DB subnet group for the DB instance.' }),
      ]),
    ),
    PendingCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        PendingCloudwatchLogsExportsSchema,
        Type.Any({
          description:
            'This <code>PendingCloudwatchLogsExports</code> structure specifies pending changes to which CloudWatch logs are enabled and which are disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingModifiedValues',
    description:
      ' This data type is used as a response element in the <a>ModifyDBInstance</a> action.',
  },
)

export type PendingModifiedValues = Static<typeof PendingModifiedValuesSchema>

export const ReadReplicaDBInstanceIdentifierListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'ReadReplicaDBInstanceIdentifierList' },
)

export type ReadReplicaDBInstanceIdentifierList = Static<
  typeof ReadReplicaDBInstanceIdentifierListSchema
>

export const ReadReplicaDBClusterIdentifierListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'ReadReplicaDBClusterIdentifierList' },
)

export type ReadReplicaDBClusterIdentifierList = Static<
  typeof ReadReplicaDBClusterIdentifierListSchema
>

export const OptionGroupMembershipSchema = Type.Object(
  {
    OptionGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
  },
  { ref: 'OptionGroupMembership', description: 'Not supported by Neptune.' },
)

export type OptionGroupMembership = Static<typeof OptionGroupMembershipSchema>

export const OptionGroupMembershipListSchema = Type.Array(
  Type.Intersect([OptionGroupMembershipSchema, Type.Any()]),
  { ref: 'OptionGroupMembershipList' },
)

export type OptionGroupMembershipList = Static<typeof OptionGroupMembershipListSchema>

export const DBInstanceStatusInfoSchema = Type.Object(
  {
    StatusType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This value is currently "read replication."' }),
      ]),
    ),
    Normal: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean value that is true if the instance is operating normally, or false if the instance is in an error state.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Status of the DB instance. For a StatusType of read replica, the values can be replicating, error, stopped, or terminated.',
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
    description: 'Provides a list of status information for a DB instance.',
  },
)

export type DBInstanceStatusInfo = Static<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = Type.Array(
  Type.Intersect([DBInstanceStatusInfoSchema, Type.Any()]),
  { ref: 'DBInstanceStatusInfoList' },
)

export type DBInstanceStatusInfoList = Static<typeof DBInstanceStatusInfoListSchema>

export const DomainMembershipSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the Active Directory Domain.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The status of the DB instance's Active Directory Domain membership, such as joined, pending-join, failed etc).",
        }),
      ]),
    ),
    FQDN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name of the Active Directory Domain.',
        }),
      ]),
    ),
    IAMRoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the IAM role to be used when making API calls to the Directory Service.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainMembership',
    description: 'An Active Directory Domain membership record associated with a DB instance.',
  },
)

export type DomainMembership = Static<typeof DomainMembershipSchema>

export const DomainMembershipListSchema = Type.Array(
  Type.Intersect([DomainMembershipSchema, Type.Any()]),
  { ref: 'DomainMembershipList' },
)

export type DomainMembershipList = Static<typeof DomainMembershipListSchema>

export const DBInstanceSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
        }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the name of the compute and memory capacity class of the DB instance.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides the name of the database engine to be used for this DB instance.',
        }),
      ]),
    ),
    DBInstanceStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this database.' }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    DBName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database name.' })]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'Specifies the connection endpoint.' }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    InstanceCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Provides the date and time the DB instance was created.' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Specifies the daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the number of days for which automatic DB snapshots are retained.',
        }),
      ]),
    ),
    DBSecurityGroups: Type.Optional(
      Type.Intersect([
        DBSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            ' Provides List of DB security group elements containing only <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
        }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'Provides a list of VPC security group elements that the DB instance belongs to.',
        }),
      ]),
    ),
    DBParameterGroups: Type.Optional(
      Type.Intersect([
        DBParameterGroupStatusListSchema,
        Type.Any({
          description: 'Provides the list of DB parameter groups applied to this DB instance.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the name of the Availability Zone the DB instance is located in.',
        }),
      ]),
    ),
    DBSubnetGroup: Type.Optional(
      Type.Intersect([
        DBSubnetGroupSchema,
        Type.Any({
          description:
            'Specifies information on the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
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
            'Specifies that changes to the DB instance are pending. This element is only included when changes are pending. Specific changes are identified by subelements.',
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
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies if the DB instance is a Multi-AZ deployment.' }),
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
          description: 'Indicates that minor version patches are applied automatically.',
        }),
      ]),
    ),
    ReadReplicaSourceDBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the identifier of the source DB instance if this DB instance is a Read Replica.',
        }),
      ]),
    ),
    ReadReplicaDBInstanceIdentifiers: Type.Optional(
      Type.Intersect([
        ReadReplicaDBInstanceIdentifierListSchema,
        Type.Any({
          description:
            'Contains one or more identifiers of the Read Replicas associated with this DB instance.',
        }),
      ]),
    ),
    ReadReplicaDBClusterIdentifiers: Type.Optional(
      Type.Intersect([
        ReadReplicaDBClusterIdentifierListSchema,
        Type.Any({
          description:
            'Contains one or more identifiers of DB clusters that are Read Replicas of this DB instance.',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'License model information for this DB instance.' }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'Specifies the Provisioned IOPS (I/O operations per second) value.',
        }),
      ]),
    ),
    OptionGroupMemberships: Type.Optional(
      Type.Intersect([
        OptionGroupMembershipListSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    CharacterSetName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    SecondaryAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, specifies the name of the secondary Availability Zone for a DB instance with multi-AZ support.',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'This flag should no longer be used.', deprecated: true }),
      ]),
    ),
    StatusInfos: Type.Optional(
      Type.Intersect([
        DBInstanceStatusInfoListSchema,
        Type.Any({
          description:
            'The status of a Read Replica. If the instance is not a Read Replica, this is blank.',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the storage type associated with DB instance.' }),
      ]),
    ),
    TdeCredentialArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN from the key store with which the instance is associated for TDE encryption.',
        }),
      ]),
    ),
    DbInstancePort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB instance is a member of.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Not supported: The encryption for DB instances is managed by the DB cluster.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Not supported: The encryption for DB instances is managed by the DB cluster.',
        }),
      ]),
    ),
    DbiResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon CloudTrail log entries whenever the Amazon KMS key for the DB instance is accessed.',
        }),
      ]),
    ),
    CACertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the CA certificate for this DB instance.' }),
      ]),
    ),
    DomainMemberships: Type.Optional(
      Type.Intersect([DomainMembershipListSchema, Type.Any({ description: 'Not supported' })]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether tags are copied from the DB instance to snapshots of the DB instance.',
        }),
      ]),
    ),
    MonitoringInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance.',
        }),
      ]),
    ),
    EnhancedMonitoringResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the Enhanced Monitoring metrics data for the DB instance.',
        }),
      ]),
    ),
    MonitoringRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN for the IAM role that permits Neptune to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance. ',
        }),
      ]),
    ),
    DBInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the DB instance.' }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported.' })]),
    ),
    IAMDatabaseAuthenticationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if Amazon Identity and Access Management (IAM) authentication is enabled, and otherwise false.',
        }),
      ]),
    ),
    PerformanceInsightsEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    PerformanceInsightsKMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    EnabledCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'A list of log types that this DB instance is configured to export to CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Indicates whether or not the DB instance has deletion protection enabled. The instance can\'t be deleted when deletion protection is enabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBInstance',
    description:
      '<p>Contains the details of an Amazon Neptune DB instance.</p> <p>This data type is used as a response element in the <a>DescribeDBInstances</a> action.</p>',
  },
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

export const ProvisionedIopsNotAvailableInAZFaultSchema = Type.Any({
  ref: 'ProvisionedIopsNotAvailableInAZFault',
})

export type ProvisionedIopsNotAvailableInAZFault = Static<
  typeof ProvisionedIopsNotAvailableInAZFaultSchema
>

export const OptionGroupNotFoundFaultSchema = Type.Any({ ref: 'OptionGroupNotFoundFault' })

export type OptionGroupNotFoundFault = Static<typeof OptionGroupNotFoundFaultSchema>

export const StorageTypeNotSupportedFaultSchema = Type.Any({ ref: 'StorageTypeNotSupportedFault' })

export type StorageTypeNotSupportedFault = Static<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = Type.Any({ ref: 'AuthorizationNotFoundFault' })

export type AuthorizationNotFoundFault = Static<typeof AuthorizationNotFoundFaultSchema>

export const DomainNotFoundFaultSchema = Type.Any({ ref: 'DomainNotFoundFault' })

export type DomainNotFoundFault = Static<typeof DomainNotFoundFaultSchema>

export const CreateDBParameterGroupResultSchema = Type.Object(
  { DBParameterGroup: Type.Optional(DBParameterGroupSchema) },
  { ref: 'CreateDBParameterGroupResult' },
)

export type CreateDBParameterGroupResult = Static<typeof CreateDBParameterGroupResultSchema>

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

export const ReadersArnListSchema = Type.Array(StringSchema, { ref: 'ReadersArnList' })

export type ReadersArnList = Static<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = Type.Object(
  {
    DBClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) for each Neptune cluster. ' }),
      ]),
    ),
    Readers: Type.Optional(
      Type.Intersect([
        ReadersArnListSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Neptune global database. ',
        }),
      ]),
    ),
    IsWriter: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the Neptune cluster is the primary cluster (that is, has read-write capability) for the Neptune global database with which it is associated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalClusterMember',
    description:
      ' A data structure with information about any primary and secondary clusters associated with an Neptune global database. ',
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
            'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database.',
        }),
      ]),
    ),
    GlobalClusterResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An immutable identifier for the global database that is unique within in all regions. This identifier is found in CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
        }),
      ]),
    ),
    GlobalClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the global database.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the current state of this global database.' }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Neptune database engine used by the global database (<code>"neptune"</code>).',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Neptune engine version used by the global database.' }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'The storage encryption setting for the global database.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'The deletion protection setting for the global database.' }),
      ]),
    ),
    GlobalClusterMembers: Type.Optional(
      Type.Intersect([
        GlobalClusterMemberListSchema,
        Type.Any({
          description:
            'A list of cluster ARNs and instance ARNs for all the DB clusters that are part of the global database.',
        }),
      ]),
    ),
  },
  {
    ref: 'GlobalCluster',
    description:
      '<p>Contains the details of an Amazon Neptune global database.</p> <p>This data type is used as a response element for the <a>CreateGlobalCluster</a>, <a>DescribeGlobalClusters</a>, <a>ModifyGlobalCluster</a>, <a>DeleteGlobalCluster</a>, <a>FailoverGlobalCluster</a>, and <a>RemoveFromGlobalCluster</a> actions.</p>',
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

export const DeleteDBClusterEndpointOutputSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterEndpointResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the endpoint.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
        }),
      ]),
    ),
    CustomEndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
      ]),
    ),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
    DBClusterEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteDBClusterEndpointOutput',
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export type DeleteDBClusterEndpointOutput = Static<typeof DeleteDBClusterEndpointOutputSchema>

export const InvalidDBClusterEndpointStateFaultSchema = Type.Any({
  ref: 'InvalidDBClusterEndpointStateFault',
})

export type InvalidDBClusterEndpointStateFault = Static<
  typeof InvalidDBClusterEndpointStateFaultSchema
>

export const DBClusterEndpointNotFoundFaultSchema = Type.Any({
  ref: 'DBClusterEndpointNotFoundFault',
})

export type DBClusterEndpointNotFoundFault = Static<typeof DBClusterEndpointNotFoundFaultSchema>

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

export const DBClusterEndpointSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterEndpointResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the endpoint.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
        }),
      ]),
    ),
    CustomEndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
      ]),
    ),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
    DBClusterEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'DBClusterEndpoint',
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon Neptune DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export type DBClusterEndpoint = Static<typeof DBClusterEndpointSchema>

export const DBClusterEndpointListSchema = Type.Array(
  Type.Intersect([DBClusterEndpointSchema, Type.Any()]),
  { ref: 'DBClusterEndpointList' },
)

export type DBClusterEndpointList = Static<typeof DBClusterEndpointListSchema>

export const DBClusterEndpointMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    DBClusterEndpoints: Type.Optional(
      Type.Intersect([
        DBClusterEndpointListSchema,
        Type.Any({
          description:
            'Contains the details of the endpoints associated with the cluster and matching any filter conditions.',
        }),
      ]),
    ),
  },
  { ref: 'DBClusterEndpointMessage' },
)

export type DBClusterEndpointMessage = Static<typeof DBClusterEndpointMessageSchema>

export const FilterValueListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'FilterValueList',
})

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'This parameter is not currently supported.' }),
    ]),
    Values: Type.Intersect([
      FilterValueListSchema,
      Type.Any({ description: 'This parameter is not currently supported.' }),
    ]),
  },
  { ref: 'Filter', description: 'This type is not currently supported.' },
)

export type Filter = Static<typeof FilterSchema>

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
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBClusterParameterGroups: Type.Optional(
      Type.Intersect([
        DBClusterParameterGroupListSchema,
        Type.Any({ description: 'A list of DB cluster parameter groups.' }),
      ]),
    ),
  },
  { ref: 'DBClusterParameterGroupsMessage' },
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
        Type.Any({ description: 'Specifies the engine specific parameters type.' }),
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
            ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
  { ref: 'Parameter', description: 'Specifies a parameter.' },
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
        Type.Any({
          description: 'Provides a list of parameters for the DB cluster parameter group.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous DescribeDBClusterParameters request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
  },
  { ref: 'DBClusterParameterGroupDetails' },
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
            '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        }),
      ]),
    ),
    AttributeValues: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon account to copy or restore.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshotAttribute',
    description:
      '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
          description:
            'The identifier of the manual DB cluster snapshot that the attributes apply to.',
        }),
      ]),
    ),
    DBClusterSnapshotAttributes: Type.Optional(
      Type.Intersect([
        DBClusterSnapshotAttributeListSchema,
        Type.Any({
          description: 'The list of attributes and values for the manual DB cluster snapshot.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBClusterSnapshotAttributesResult',
    description:
      '<p>Contains the results of a successful call to the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon accounts to copy or restore a manual DB cluster snapshot. For more information, see the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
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
            ' An optional pagination token provided by a previous <a>DescribeDBClusterSnapshots</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    DBClusterSnapshots: Type.Optional(
      Type.Intersect([
        DBClusterSnapshotListSchema,
        Type.Any({ description: 'Provides a list of DB cluster snapshots for the user.' }),
      ]),
    ),
  },
  { ref: 'DBClusterSnapshotMessage' },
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
            'A pagination token that can be used in a subsequent DescribeDBClusters request.',
        }),
      ]),
    ),
    DBClusters: Type.Optional(
      Type.Intersect([
        DBClusterListSchema,
        Type.Any({ description: 'Contains a list of DB clusters for the user.' }),
      ]),
    ),
  },
  { ref: 'DBClusterMessage' },
)

export type DBClusterMessage = Static<typeof DBClusterMessageSchema>

export const CharacterSetSchema = Type.Object(
  {
    CharacterSetName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the character set.' })]),
    ),
    CharacterSetDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the character set.' }),
      ]),
    ),
  },
  { ref: 'CharacterSet', description: 'Specifies a character set.' },
)

export type CharacterSet = Static<typeof CharacterSetSchema>

export const SupportedCharacterSetsListSchema = Type.Array(
  Type.Intersect([CharacterSetSchema, Type.Any()]),
  { ref: 'SupportedCharacterSetsList' },
)

export type SupportedCharacterSetsList = Static<typeof SupportedCharacterSetsListSchema>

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
          description: 'The version of the database engine that a DB instance can be upgraded to.',
        }),
      ]),
    ),
    AutoUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether the target version is applied to any source DB instances that have AutoMinorVersionUpgrade set to true.',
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
    SupportsGlobalDatabases: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether you can use Neptune global databases with the target engine version.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpgradeTarget',
    description: 'The version of the database engine that a DB instance can be upgraded to.',
  },
)

export type UpgradeTarget = Static<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = Type.Array(
  Type.Intersect([UpgradeTargetSchema, Type.Any()]),
  { ref: 'ValidUpgradeTargetList' },
)

export type ValidUpgradeTargetList = Static<typeof ValidUpgradeTargetListSchema>

export const TimezoneSchema = Type.Object(
  {
    TimezoneName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the time zone.' })]),
    ),
  },
  { ref: 'Timezone', description: 'A time zone associated with a <a>DBInstance</a>.' },
)

export type Timezone = Static<typeof TimezoneSchema>

export const SupportedTimezonesListSchema = Type.Array(
  Type.Intersect([TimezoneSchema, Type.Any()]),
  { ref: 'SupportedTimezonesList' },
)

export type SupportedTimezonesList = Static<typeof SupportedTimezonesListSchema>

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
          description: 'The name of the DB parameter group family for the database engine.',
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
    DefaultCharacterSet: Type.Optional(
      Type.Intersect([
        CharacterSetSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    SupportedCharacterSets: Type.Optional(
      Type.Intersect([
        SupportedCharacterSetsListSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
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
    SupportedTimezones: Type.Optional(
      Type.Intersect([
        SupportedTimezonesListSchema,
        Type.Any({
          description:
            'A list of the time zones supported by this engine for the <code>Timezone</code> parameter of the <code>CreateDBInstance</code> action.',
        }),
      ]),
    ),
    ExportableLogTypes: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The types of logs that the database engine has available for export to CloudWatch Logs.',
        }),
      ]),
    ),
    SupportsLogExportsToCloudwatchLogs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether the engine version supports exporting the log types specified by ExportableLogTypes to CloudWatch Logs.',
        }),
      ]),
    ),
    SupportsReadReplica: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether the database engine version supports read replicas.',
        }),
      ]),
    ),
    SupportsGlobalDatabases: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether you can use Aurora global databases with a specific DB engine version.',
        }),
      ]),
    ),
  },
  {
    ref: 'DBEngineVersion',
    description:
      ' This data type is used as a response element in the action <a>DescribeDBEngineVersions</a>.',
  },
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
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBEngineVersions: Type.Optional(
      Type.Intersect([
        DBEngineVersionListSchema,
        Type.Any({ description: ' A list of <code>DBEngineVersion</code> elements.' }),
      ]),
    ),
  },
  { ref: 'DBEngineVersionMessage' },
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
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
    DBInstances: Type.Optional(
      Type.Intersect([
        DBInstanceListSchema,
        Type.Any({ description: ' A list of <a>DBInstance</a> instances.' }),
      ]),
    ),
  },
  { ref: 'DBInstanceMessage' },
)

export type DBInstanceMessage = Static<typeof DBInstanceMessageSchema>

export const DBParameterGroupListSchema = Type.Array(
  Type.Intersect([DBParameterGroupSchema, Type.Any()]),
  { ref: 'DBParameterGroupList' },
)

export type DBParameterGroupList = Static<typeof DBParameterGroupListSchema>

export const DBParameterGroupsMessageSchema = Type.Object(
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
    DBParameterGroups: Type.Optional(
      Type.Intersect([
        DBParameterGroupListSchema,
        Type.Any({ description: 'A list of <a>DBParameterGroup</a> instances.' }),
      ]),
    ),
  },
  { ref: 'DBParameterGroupsMessage' },
)

export type DBParameterGroupsMessage = Static<typeof DBParameterGroupsMessageSchema>

export const DBParameterGroupDetailsSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'A list of <a>Parameter</a> values.' }),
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
  { ref: 'DBParameterGroupDetails' },
)

export type DBParameterGroupDetails = Static<typeof DBParameterGroupDetailsSchema>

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
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    DBSubnetGroups: Type.Optional(
      Type.Intersect([
        DBSubnetGroupsSchema,
        Type.Any({ description: ' A list of <a>DBSubnetGroup</a> instances.' }),
      ]),
    ),
  },
  { ref: 'DBSubnetGroupMessage' },
)

export type DBSubnetGroupMessage = Static<typeof DBSubnetGroupMessageSchema>

export const EngineDefaultsSchema = Type.Object(
  {
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the DB parameter group family that the engine default parameters apply to.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'Contains a list of engine default parameters.' }),
      ]),
    ),
  },
  {
    ref: 'EngineDefaults',
    description:
      ' Contains the result of a successful invocation of the <a>DescribeEngineDefaultParameters</a> action.',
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

export const DescribeEngineDefaultParametersResultSchema = Type.Object(
  { EngineDefaults: Type.Optional(EngineDefaultsSchema) },
  { ref: 'DescribeEngineDefaultParametersResult' },
)

export type DescribeEngineDefaultParametersResult = Static<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const EventCategoriesMapSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source type that the returned categories belong to' }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'The event categories for the specified source type' }),
      ]),
    ),
  },
  {
    ref: 'EventCategoriesMap',
    description:
      'Contains the results of a successful invocation of the <a>DescribeEventCategories</a> action.',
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
        Type.Any({ description: 'A list of EventCategoriesMap data types.' }),
      ]),
    ),
  },
  { ref: 'EventCategoriesMessage' },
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
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    EventSubscriptionsList: Type.Optional(
      Type.Intersect([
        EventSubscriptionsListSchema,
        Type.Any({ description: 'A list of EventSubscriptions data types.' }),
      ]),
    ),
  },
  { ref: 'EventSubscriptionsMessage' },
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
  {
    ref: 'Event',
    description:
      ' This data type is used as a response element in the <a>DescribeEvents</a> action.',
  },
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
            ' An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: ' A list of <a>Event</a> instances.' }),
      ]),
    ),
  },
  { ref: 'EventsMessage' },
)

export type EventsMessage = Static<typeof EventsMessageSchema>

export const GlobalClusterListSchema = Type.Array(
  Type.Intersect([GlobalClusterSchema, Type.Any()]),
  { ref: 'GlobalClusterList' },
)

export type GlobalClusterList = Static<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token. If this parameter is returned in the response, more records are available, which can be retrieved by one or more additional calls to <code>DescribeGlobalClusters</code>.',
        }),
      ]),
    ),
    GlobalClusters: Type.Optional(
      Type.Intersect([
        GlobalClusterListSchema,
        Type.Any({
          description: 'The list of global clusters and instances returned by this request.',
        }),
      ]),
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
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The engine type of a DB instance.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The engine version of a DB instance.' }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The DB instance class for a DB instance.' }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The license model for a DB instance.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({ description: 'A list of Availability Zones for a DB instance.' }),
      ]),
    ),
    MultiAZCapable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether a DB instance is Multi-AZ capable.' }),
      ]),
    ),
    ReadReplicaCapable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether a DB instance can have a Read Replica.' }),
      ]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether a DB instance is in a VPC.' }),
      ]),
    ),
    SupportsStorageEncryption: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether a DB instance supports encrypted storage.' }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the storage type for a DB instance.' }),
      ]),
    ),
    SupportsIops: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether a DB instance supports provisioned IOPS.' }),
      ]),
    ),
    SupportsEnhancedMonitoring: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.',
        }),
      ]),
    ),
    SupportsIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether a DB instance supports IAM database authentication.',
        }),
      ]),
    ),
    SupportsPerformanceInsights: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    MinStorageSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Minimum storage size for a DB instance.' }),
      ]),
    ),
    MaxStorageSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Maximum storage size for a DB instance.' }),
      ]),
    ),
    MinIopsPerDbInstance: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Minimum total provisioned IOPS for a DB instance.' }),
      ]),
    ),
    MaxIopsPerDbInstance: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Maximum total provisioned IOPS for a DB instance.' }),
      ]),
    ),
    MinIopsPerGib: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({ description: 'Minimum provisioned IOPS per GiB for a DB instance.' }),
      ]),
    ),
    MaxIopsPerGib: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({ description: 'Maximum provisioned IOPS per GiB for a DB instance.' }),
      ]),
    ),
    SupportsGlobalDatabases: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether you can use Neptune global databases with a specific combination of other DB engine attributes.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrderableDBInstanceOption',
    description:
      '<p>Contains a list of available options for a DB instance.</p> <p> This data type is used as a response element in the <a>DescribeOrderableDBInstanceOptions</a> action.</p>',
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
          description:
            'An <a>OrderableDBInstanceOption</a> structure containing information about orderable options for the DB instance.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
  },
  { ref: 'OrderableDBInstanceOptionsMessage' },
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
        Type.Any({ description: 'A list of the pending maintenance actions for the resource.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PendingMaintenanceActionsMessage' },
)

export type PendingMaintenanceActionsMessage = Static<typeof PendingMaintenanceActionsMessageSchema>

export const RangeSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The minimum value in the range.' })]),
    ),
    To: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The maximum value in the range.' })]),
    ),
    Step: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000, 7,000, 8,000...",
        }),
      ]),
    ),
  },
  { ref: 'Range', description: 'A range of integer values.' },
)

export type Range = Static<typeof RangeSchema>

export const RangeListSchema = Type.Array(Type.Intersect([RangeSchema, Type.Any()]), {
  ref: 'RangeList',
})

export type RangeList = Static<typeof RangeListSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const DoubleRangeSchema = Type.Object(
  {
    From: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The minimum value in the range.' })]),
    ),
    To: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The maximum value in the range.' })]),
    ),
  },
  { ref: 'DoubleRange', description: 'A range of double values.' },
)

export type DoubleRange = Static<typeof DoubleRangeSchema>

export const DoubleRangeListSchema = Type.Array(Type.Intersect([DoubleRangeSchema, Type.Any()]), {
  ref: 'DoubleRangeList',
})

export type DoubleRangeList = Static<typeof DoubleRangeListSchema>

export const ValidStorageOptionsSchema = Type.Object(
  {
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The valid storage types for your DB instance. For example, gp2, io1.',
        }),
      ]),
    ),
    StorageSize: Type.Optional(
      Type.Intersect([
        RangeListSchema,
        Type.Any({
          description: 'The valid range of storage in gibibytes. For example, 100 to 16384.',
        }),
      ]),
    ),
    ProvisionedIops: Type.Optional(
      Type.Intersect([
        RangeListSchema,
        Type.Any({ description: 'The valid range of provisioned IOPS. For example, 1000-20000.' }),
      ]),
    ),
    IopsToStorageRatio: Type.Optional(
      Type.Intersect([
        DoubleRangeListSchema,
        Type.Any({
          description:
            'The valid range of Provisioned IOPS to gibibytes of storage multiplier. For example, 3-10, which means that provisioned IOPS can be between 3 and 10 times storage.',
        }),
      ]),
    ),
  },
  {
    ref: 'ValidStorageOptions',
    description:
      '<p>Information about valid modifications that you can make to your DB instance.</p> <p>Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action.</p>',
  },
)

export type ValidStorageOptions = Static<typeof ValidStorageOptionsSchema>

export const ValidStorageOptionsListSchema = Type.Array(
  Type.Intersect([ValidStorageOptionsSchema, Type.Any()]),
  { ref: 'ValidStorageOptionsList' },
)

export type ValidStorageOptionsList = Static<typeof ValidStorageOptionsListSchema>

export const ValidDBInstanceModificationsMessageSchema = Type.Object(
  {
    Storage: Type.Optional(
      Type.Intersect([
        ValidStorageOptionsListSchema,
        Type.Any({ description: 'Valid storage options for your DB instance.' }),
      ]),
    ),
  },
  {
    ref: 'ValidDBInstanceModificationsMessage',
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <a>DescribeValidDBInstanceModifications</a> action. You can use this information when you call <a>ModifyDBInstance</a>. ',
  },
)

export type ValidDBInstanceModificationsMessage = Static<
  typeof ValidDBInstanceModificationsMessageSchema
>

export const DescribeValidDBInstanceModificationsResultSchema = Type.Object(
  { ValidDBInstanceModificationsMessage: Type.Optional(ValidDBInstanceModificationsMessageSchema) },
  { ref: 'DescribeValidDBInstanceModificationsResult' },
)

export type DescribeValidDBInstanceModificationsResult = Static<
  typeof DescribeValidDBInstanceModificationsResultSchema
>

export const FailoverDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'FailoverDBClusterResult' },
)

export type FailoverDBClusterResult = Static<typeof FailoverDBClusterResultSchema>

export const FailoverGlobalClusterResultSchema = Type.Object(
  { GlobalCluster: Type.Optional(GlobalClusterSchema) },
  { ref: 'FailoverGlobalClusterResult' },
)

export type FailoverGlobalClusterResult = Static<typeof FailoverGlobalClusterResultSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const TagListMessageSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'List of tags returned by the ListTagsForResource operation.' }),
      ]),
    ),
  },
  { ref: 'TagListMessage' },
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

export const ModifyDBClusterEndpointOutputSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterEndpointResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the endpoint.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that cannot be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
        }),
      ]),
    ),
    CustomEndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
      ]),
    ),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
    DBClusterEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyDBClusterEndpointOutput',
    description:
      '<p>This data type represents the information you need to connect to an Amazon Neptune DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  },
)

export type ModifyDBClusterEndpointOutput = Static<typeof ModifyDBClusterEndpointOutputSchema>

export const DBClusterParameterGroupNameMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DBClusterParameterGroupNameMessage' },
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

export const CertificateNotFoundFaultSchema = Type.Any({ ref: 'CertificateNotFoundFault' })

export type CertificateNotFoundFault = Static<typeof CertificateNotFoundFaultSchema>

export const DBParameterGroupNameMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides the name of the DB parameter group.' }),
      ]),
    ),
  },
  { ref: 'DBParameterGroupNameMessage' },
)

export type DBParameterGroupNameMessage = Static<typeof DBParameterGroupNameMessageSchema>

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

export const PromoteReadReplicaDBClusterResultSchema = Type.Object(
  { DBCluster: Type.Optional(DBClusterSchema) },
  { ref: 'PromoteReadReplicaDBClusterResult' },
)

export type PromoteReadReplicaDBClusterResult = Static<
  typeof PromoteReadReplicaDBClusterResultSchema
>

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

export const DBClusterRoleNotFoundFaultSchema = Type.Any({ ref: 'DBClusterRoleNotFoundFault' })

export type DBClusterRoleNotFoundFault = Static<typeof DBClusterRoleNotFoundFaultSchema>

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

export const AddRoleToDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DB cluster to associate the IAM role with.' }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to associate with the Neptune DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      }),
    ]),
    FeatureName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the feature for the Neptune DB cluster that the IAM role is to be associated with. For the list of supported feature names, see <a href="neptune/latest/userguide/api-other-apis.html#DBEngineVersion">DBEngineVersion</a>.',
        }),
      ]),
    ),
  },
  { ref: 'AddRoleToDBClusterMessage' },
)

export type AddRoleToDBClusterMessage = Static<typeof AddRoleToDBClusterMessageSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the event notification subscription you want to add a source identifier to.',
      }),
    ]),
    SourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AddSourceIdentifierToSubscriptionMessage' },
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
          'The Amazon Neptune resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to be assigned to the Amazon Neptune resource.' }),
    ]),
  },
  { ref: 'AddTagsToResourceMessage' },
)

export type AddTagsToResourceMessage = Static<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = Type.Object(
  {
    ResourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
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
          "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'ApplyPendingMaintenanceActionMessage' },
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
      '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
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
          '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> <li> <p>If the source DB cluster parameter group is in the same Amazon Region as the copy, specify a valid DB parameter group identifier, for example <code>my-db-cluster-param-group</code>, or a valid ARN.</p> </li> <li> <p>If the source DB parameter group is in a different Amazon Region than the copy, specify a valid DB cluster parameter group ARN, for example <code>arn:aws:rds:us-east-1:123456789012:cluster-pg:custom-cluster-group1</code>.</p> </li> </ul>',
      }),
    ]),
    TargetDBClusterParameterGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>',
      }),
    ]),
    TargetDBClusterParameterGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the copied DB cluster parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The tags to be assigned to the copied DB cluster parameter group.',
        }),
      ]),
    ),
  },
  { ref: 'CopyDBClusterParameterGroupMessage' },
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
          '<p>The identifier of the DB cluster snapshot to copy. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>Specify a valid DB snapshot identifier.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
      }),
    ]),
    TargetDBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The Amazon Amazon KMS key ID for an encrypted DB cluster snapshot. The KMS key ID is the Amazon Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS encryption key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon account, then you must specify a value for <code>KmsKeyId</code>.</p> <p> KMS encryption keys are specific to the Amazon Region that they are created in, and you can't use encryption keys from one Amazon Region in another Amazon Region.</p> <p>You cannot encrypt an unencrypted DB cluster snapshot when you copy it. If you try to copy an unencrypted DB cluster snapshot and specify a value for the KmsKeyId parameter, an error is returned.</p>",
        }),
      ]),
    ),
    PreSignedUrl: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not currently supported.' })]),
    ),
    CopyTags: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'True to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot, and otherwise false. The default is false.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the new DB cluster snapshot copy.' }),
      ]),
    ),
  },
  { ref: 'CopyDBClusterSnapshotMessage' },
)

export type CopyDBClusterSnapshotMessage = Static<typeof CopyDBClusterSnapshotMessageSchema>

export const CopyDBParameterGroupMessageSchema = Type.Object(
  {
    SourceDBParameterGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> <li> <p>Must specify a valid DB parameter group identifier, for example <code>my-db-param-group</code>, or a valid ARN.</p> </li> </ul>',
      }),
    ]),
    TargetDBParameterGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>',
      }),
    ]),
    TargetDBParameterGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the copied DB parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the copied DB parameter group.' }),
      ]),
    ),
  },
  { ref: 'CopyDBParameterGroupMessage' },
)

export type CopyDBParameterGroupMessage = Static<typeof CopyDBParameterGroupMessageSchema>

export const CreateDBClusterEndpointMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
      }),
    ]),
    DBClusterEndpointIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier to use for the new endpoint. This parameter is stored as a lowercase string.',
      }),
    ]),
    EndpointType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
      }),
    ]),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the Amazon Neptune resource.' }),
      ]),
    ),
  },
  { ref: 'CreateDBClusterEndpointMessage' },
)

export type CreateDBClusterEndpointMessage = Static<typeof CreateDBClusterEndpointMessageSchema>

export const VpcSecurityGroupIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'VpcSecurityGroupIdList',
})

export type VpcSecurityGroupIdList = Static<typeof VpcSecurityGroupIdListSchema>

export const ServerlessV2ScalingConfigurationSchema = Type.Object(
  {
    MinCapacity: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerlessV2ScalingConfiguration',
    description:
      '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
  },
)

export type ServerlessV2ScalingConfiguration = Static<typeof ServerlessV2ScalingConfigurationSchema>

export const CreateDBClusterMessageSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'A list of EC2 Availability Zones that instances in the DB cluster can be created in.',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        }),
      ]),
    ),
    CharacterSetName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name for your database of up to 64 alpha-numeric characters. If you do not provide a name, Amazon Neptune will not create a database in the DB cluster you are creating.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      }),
    ]),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description: 'A list of EC2 VPC security groups to associate with this DB cluster.',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A DB subnet group to associate with this DB cluster.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>neptune</code> </p>',
      }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the database engine to use for the new DB cluster.</p> <p>Example: <code>1.0.2.1</code> </p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the instances in the DB cluster accept connections.</p> <p> Default: <code>8182</code> </p>',
        }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Neptune User Guide.</i> </p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    ReplicationSourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the new DB cluster.' }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Specifies whether the DB cluster is encrypted.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon KMS key identifier for an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If an encryption key is not specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon Neptune will use the encryption key used to encrypt the source. Otherwise, Amazon Neptune will use your default encryption key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is true and <code>ReplicationSourceIdentifier</code> is not specified, then Amazon Neptune will use your default encryption key.</p> </li> </ul> <p>Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p> <p>If you create a Read Replica of an encrypted DB cluster in another Amazon Region, you must set <code>KmsKeyId</code> to a KMS key ID that is valid in the destination Amazon Region. This key is used to encrypt the Read Replica in that Amazon Region.</p>',
        }),
      ]),
    ),
    PreSignedUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If set to <code>true</code>, enables Amazon Identity and Access Management (IAM) authentication for the entire DB cluster (this cannot be set at an instance level).</p> <p>Default: <code>false</code>.</p>',
        }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is enabled.",
        }),
      ]),
    ),
    ServerlessV2ScalingConfiguration: Type.Optional(ServerlessV2ScalingConfigurationSchema),
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            'The ID of the Neptune global database to which this new DB cluster should be added.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDBClusterMessage' },
)

export type CreateDBClusterMessage = Static<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBClusterParameterGroup.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      }),
    ]),
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the DB cluster parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the new DB cluster parameter group.' }),
      ]),
    ),
  },
  { ref: 'CreateDBClusterParameterGroupMessage' },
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
          '<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>',
      }),
    ]),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the DB cluster to create a snapshot for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the DB cluster snapshot.' }),
      ]),
    ),
  },
  { ref: 'CreateDBClusterSnapshotMessage' },
)

export type CreateDBClusterSnapshotMessage = Static<typeof CreateDBClusterSnapshotMessageSchema>

export const DBSecurityGroupNameListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'DBSecurityGroupNameList' },
)

export type DBSecurityGroupNameList = Static<typeof DBSecurityGroupNameListSchema>

export const CreateDBInstanceMessageSchema = Type.Object(
  {
    DBName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported.' })]),
    ),
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
      }),
    ]),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Not supported by Neptune.' }),
      ]),
    ),
    DBInstanceClass: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.',
      }),
    ]),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>neptune</code> </p>',
      }),
    ]),
    MasterUsername: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    DBSecurityGroups: Type.Optional(
      Type.Intersect([
        DBSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of DB security groups to associate with this DB instance.</p> <p>Default: The default DB security group for the database engine.</p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> The EC2 Availability Zone that the DB instance is created in</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Region.</p> <p> Example: <code>us-east-1d</code> </p> <p> Constraint: The AvailabilityZone parameter can't be specified if the MultiAZ parameter is set to <code>true</code>. The specified Availability Zone must be in the same Amazon Region as the current endpoint.</p>",
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A DB subnet group to associate with this DB instance.</p> <p>If there is no DB subnet group, then it is a non-VPC DB instance.</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB parameter group to associate with this DB instance. If this argument is omitted, the default DBParameterGroup for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which automated backups are retained.</p> <p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35</p> </li> <li> <p>Cannot be set to 0 if the DB instance is a source to Read Replicas</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The daily time range during which automated backups are created.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the database accepts connections.</p> <p>Not applicable. The port is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p> Default: <code>8182</code> </p> <p>Type: Integer</p>',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Specifies if the DB instance is a Multi-AZ deployment. You can't set the AvailabilityZone parameter if the MultiAZ parameter is set to true.",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the database engine to use. Currently, setting this parameter has no effect.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>Indicates that minor engine upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>License model information for this DB instance.</p> <p> Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.',
        }),
      ]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    CharacterSetName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'This flag should no longer be used.', deprecated: true }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the new instance.' }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the DB cluster that the instance will belong to.</p> <p>For information on creating a DB cluster, see <a>CreateDBCluster</a>.</p> <p>Type: String</p>',
      }),
    ]),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Not applicable. Storage is managed by the DB Cluster.</p>',
        }),
      ]),
    ),
    TdeCredentialArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN from the key store with which to associate the instance for TDE encryption.',
        }),
      ]),
    ),
    TdeCredentialPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The password for the given ARN from the key store in order to access the device.',
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies whether the DB instance is encrypted.</p> <p>Not applicable. The encryption for DB instances is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>Default: false</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon KMS key identifier for an encrypted DB instance.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are creating a DB instance with the same Amazon account that owns the KMS encryption key used to encrypt the new DB instance, then you can use the KMS key alias instead of the ARN for the KM encryption key.</p> <p>Not applicable. The KMS key identifier is managed by the DB cluster. For more information, see <a>CreateDBCluster</a>.</p> <p>If the <code>StorageEncrypted</code> parameter is true, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon Neptune will use your default encryption key. Amazon KMS creates the default encryption key for your Amazon account. Your Amazon account has a different default encryption key for each Amazon Region.</p>',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specify the Active Directory Domain to create the instance in.' }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        }),
      ]),
    ),
    MonitoringInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        }),
      ]),
    ),
    MonitoringRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        }),
      ]),
    ),
    DomainIAMRoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify the name of the IAM role to be used when making API calls to the Directory Service.',
        }),
      ]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the order in which an Read Replica is promoted to the primary instance after a failure of the existing primary instance. </p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time zone of the DB instance.' }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Not supported by Neptune (ignored).' }),
      ]),
    ),
    EnablePerformanceInsights: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    PerformanceInsightsKMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The list of log types that need to be enabled for exporting to CloudWatch Logs.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.</p> <p>DB instances in a DB cluster can be deleted even when deletion protection is enabled in their parent DB cluster.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDBInstanceMessage' },
)

export type CreateDBInstanceMessage = Static<typeof CreateDBInstanceMessageSchema>

export const CreateDBParameterGroupMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
      }),
    ]),
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the DB parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the new DB parameter group.' }),
      ]),
    ),
  },
  { ref: 'CreateDBParameterGroupMessage' },
)

export type CreateDBParameterGroupMessage = Static<typeof CreateDBParameterGroupMessageSchema>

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
          '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>',
      }),
    ]),
    DBSubnetGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the DB subnet group.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'The EC2 Subnet IDs for the DB subnet group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the new DB subnet group.' }),
      ]),
    ),
  },
  { ref: 'CreateDBSubnetGroupMessage' },
)

export type CreateDBSubnetGroupMessage = Static<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the subscription.</p> <p>Constraints: The name must be less than 255 characters.</p>',
      }),
    ]),
    SnsTopicArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
      }),
    ]),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> </p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
        }),
      ]),
    ),
    SourceIds: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIds are supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is a DB instance, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> </ul>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' A Boolean value; set to <b>true</b> to activate the subscription, set to <b>false</b> to create the subscription but not active it.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be applied to the new event subscription.' }),
      ]),
    ),
  },
  { ref: 'CreateEventSubscriptionMessage' },
)

export type CreateEventSubscriptionMessage = Static<typeof CreateEventSubscriptionMessageSchema>

export const CreateGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({ description: 'The cluster identifier of the new global database cluster.' }),
    ]),
    SourceDBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(<i>Optional</i>) The Amazon Resource Name (ARN) of an existing Neptune DB cluster to use as the primary cluster of the new global database.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the database engine to be used in the global database.</p> <p>Valid values: <code>neptune</code> </p>',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Neptune engine version to be used by the global database.</p> <p>Valid values: <code>1.2.0.0</code> or above.</p>',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "The deletion protection setting for the new global database. The global database can't be deleted when deletion protection is enabled.",
        }),
      ]),
    ),
    StorageEncrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'The storage encryption setting for the new global database cluster.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGlobalClusterMessage' },
)

export type CreateGlobalClusterMessage = Static<typeof CreateGlobalClusterMessageSchema>

export const DeleteDBClusterEndpointMessageSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier associated with the custom endpoint. This parameter is stored as a lowercase string.',
      }),
    ]),
  },
  { ref: 'DeleteDBClusterEndpointMessage' },
)

export type DeleteDBClusterEndpointMessage = Static<typeof DeleteDBClusterEndpointMessageSchema>

export const DeleteDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The DB cluster identifier for the DB cluster to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing DBClusterIdentifier.</p> </li> </ul>",
      }),
    ]),
    SkipFinalSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> Determines whether a final DB cluster snapshot is created before the DB cluster is deleted. If <code>true</code> is specified, no DB cluster snapshot is created. If <code>false</code> is specified, a DB cluster snapshot is created before the DB cluster is deleted.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    FinalDBSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is set to <code>false</code>.</p> <note> <p> Specifying this parameter and also setting the <code>SkipFinalShapshot</code> parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDBClusterMessage' },
)

export type DeleteDBClusterMessage = Static<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Cannot be associated with any DB clusters.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'DeleteDBClusterParameterGroupMessage' },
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
          '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
      }),
    ]),
  },
  { ref: 'DeleteDBClusterSnapshotMessage' },
)

export type DeleteDBClusterSnapshotMessage = Static<typeof DeleteDBClusterSnapshotMessageSchema>

export const DeleteDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The DB instance identifier for the DB instance to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB instance.</p> </li> </ul>",
      }),
    ]),
    SkipFinalSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p> Determines whether a final DB snapshot is created before the DB instance is deleted. If <code>true</code> is specified, no DBSnapshot is created. If <code>false</code> is specified, a DB snapshot is created before the DB instance is deleted.</p> <p>Note that when a DB instance is in a failure state and has a status of 'failed', 'incompatible-restore', or 'incompatible-network', it can only be deleted when the SkipFinalSnapshot parameter is set to \"true\".</p> <p>Specify <code>true</code> when deleting a Read Replica.</p> <note> <p>The FinalDBSnapshotIdentifier parameter must be specified if SkipFinalSnapshot is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>",
        }),
      ]),
    ),
    FinalDBSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The DBSnapshotIdentifier of the new DBSnapshot created when SkipFinalSnapshot is set to <code>false</code>.</p> <note> <p>Specifying this parameter and also setting the SkipFinalShapshot parameter to true results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Cannot be specified when deleting a Read Replica.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDBInstanceMessage' },
)

export type DeleteDBInstanceMessage = Static<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBParameterGroupMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Cannot be associated with any DB instances</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'DeleteDBParameterGroupMessage' },
)

export type DeleteDBParameterGroupMessage = Static<typeof DeleteDBParameterGroupMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints:</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
    ]),
  },
  { ref: 'DeleteDBSubnetGroupMessage' },
)

export type DeleteDBSubnetGroupMessage = Static<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the event notification subscription you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteEventSubscriptionMessage' },
)

export type DeleteEventSubscriptionMessage = Static<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description: 'The cluster identifier of the global database cluster being deleted.',
      }),
    ]),
  },
  { ref: 'DeleteGlobalClusterMessage' },
)

export type DeleteGlobalClusterMessage = Static<typeof DeleteGlobalClusterMessageSchema>

export const FilterListSchema = Type.Array(Type.Intersect([FilterSchema, Type.Any()]), {
  ref: 'FilterList',
})

export type FilterList = Static<typeof FilterListSchema>

export const DescribeDBClusterEndpointsMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    DBClusterEndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the endpoint to describe. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBClusterEndpointsMessage' },
)

export type DescribeDBClusterEndpointsMessage = Static<
  typeof DescribeDBClusterEndpointsMessageSchema
>

export const DescribeDBClusterParameterGroupsMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific DB cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBClusterParameterGroupsMessage' },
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
          '<p>The name of a specific DB cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
      }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBClusterParametersMessage' },
)

export type DescribeDBClusterParametersMessage = Static<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier for the DB cluster snapshot to describe the attributes for.',
      }),
    ]),
  },
  { ref: 'DescribeDBClusterSnapshotAttributesMessage' },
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
            "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
        }),
      ]),
    ),
    DBClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A specific DB cluster snapshot identifier to describe. This parameter can't be used in conjunction with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBClusterSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon Neptune for my Amazon account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by setting the <code>IncludeShared</code> parameter to <code>true</code>. You can include public DB cluster snapshots with these results by setting the <code>IncludePublic</code> parameter to <code>true</code>.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    IncludeShared: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>True to include shared manual DB cluster snapshots from other Amazon accounts that this Amazon account has been given permission to copy or restore, and otherwise false. The default is <code>false</code>.</p> <p>You can give an Amazon account permission to restore a manual DB cluster snapshot from another Amazon account by the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        }),
      ]),
    ),
    IncludePublic: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>True to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon account, and otherwise false. The default is <code>false</code>. The default is false.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBClusterSnapshotsMessage' },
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
            "<p>The user-supplied DB cluster identifier. If this parameter is specified, information from only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBClusterIdentifier.</p> </li> </ul>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB clusters created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB clusters are returned, you could use the following command:</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <a>DescribeDBClusters</a> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBClustersMessage' },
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
            '<p>The database engine version to return.</p> <p>Example: <code>5.1.49</code> </p>',
        }),
      ]),
    ),
    DBParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific DB parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBParameterGroupFamily.</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([FilterListSchema, Type.Any({ description: 'Not currently supported.' })]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so that the following results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
            'If this parameter is specified and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.',
        }),
      ]),
    ),
    ListSupportedTimezones: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If this parameter is specified and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBEngineVersionsMessage' },
)

export type DescribeDBEngineVersionsMessage = Static<typeof DescribeDBEngineVersionsMessageSchema>

export const DescribeDBInstancesMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The user-supplied instance identifier. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>engine</code> - Accepts an engine name (such as <code>neptune</code>), and restricts the results list to DB instances created by that engine.</p> </li> </ul> <p>For example, to invoke this API from the Amazon CLI and filter so that only Neptune DB instances are returned, you could use the following command:</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBInstancesMessage' },
)

export type DescribeDBInstancesMessage = Static<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBParameterGroupsMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeDBParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBParameterGroupsMessage' },
)

export type DescribeDBParameterGroupsMessage = Static<typeof DescribeDBParameterGroupsMessageSchema>

export const DescribeDBParametersMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The parameter types to return.</p> <p>Default: All parameter types returned</p> <p>Valid Values: <code>user | system | engine-default</code> </p>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeDBParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBParametersMessage' },
)

export type DescribeDBParametersMessage = Static<typeof DescribeDBParametersMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the DB subnet group to return details for.' }),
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDBSubnetGroupsMessage' },
)

export type DescribeDBSubnetGroupsMessage = Static<typeof DescribeDBSubnetGroupsMessageSchema>

export const DescribeEngineDefaultClusterParametersMessageSchema = Type.Object(
  {
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the DB cluster parameter group family to return engine parameter information for.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEngineDefaultClusterParametersMessage' },
)

export type DescribeEngineDefaultClusterParametersMessage = Static<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = Type.Object(
  {
    DBParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DB parameter group family.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([FilterListSchema, Type.Any({ description: 'Not currently supported.' })]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEngineDefaultParametersMessage' },
)

export type DescribeEngineDefaultParametersMessage = Static<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that is generating the events.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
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
  { ref: 'DescribeEventCategoriesMessage' },
)

export type DescribeEventCategoriesMessage = Static<typeof DescribeEventCategoriesMessageSchema>

export const DescribeEventSubscriptionsMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the event notification subscription you want to describe.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventSubscriptionsMessage' },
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
            '<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If SourceIdentifier is supplied, SourceType must also be provided.</p> </li> <li> <p>If the source type is <code>DBInstance</code>, then a <code>DBInstanceIdentifier</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSecurityGroup</code>, a <code>DBSecurityGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBParameterGroup</code>, a <code>DBParameterGroupName</code> must be supplied.</p> </li> <li> <p>If the source type is <code>DBSnapshot</code>, a <code>DBSnapshotIdentifier</code> must be supplied.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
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
            '<p> The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p> The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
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
            'A list of event categories that trigger notifications for a event notification subscription.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsMessage' },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const DescribeGlobalClustersMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            '<p>The user-supplied DB cluster identifier. If this parameter is specified, only information about the specified DB cluster is returned. This parameter is not case-sensitive.</p> <p>Constraints: If supplied, must match an existing DB cluster identifier.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination marker token is included in the response that you can use to retrieve the remaining results.</p> <p>Default: <code>100</code> </p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(<i>Optional</i>) A pagination token returned by a previous call to <code>DescribeGlobalClusters</code>. If this parameter is specified, the response will only include records beyond the marker, up to the number specified by <code>MaxRecords</code>.',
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
      Type.Any({ description: 'The name of the engine to retrieve DB instance options for.' }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The engine version filter value. Specify this parameter to show only the available offerings matching the specified engine version.',
        }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.',
        }),
      ]),
    ),
    Vpc: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The VPC filter value. Specify this parameter to show only the available VPC or non-VPC offerings.',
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
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrderableDBInstanceOptionsMessage' },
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
            '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list will only include pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list will only include pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribePendingMaintenanceActionsMessage' },
)

export type DescribePendingMaintenanceActionsMessage = Static<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const DescribeValidDBInstanceModificationsMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The customer identifier or the ARN of your DB instance.' }),
    ]),
  },
  { ref: 'DescribeValidDBInstanceModificationsMessage' },
)

export type DescribeValidDBInstanceModificationsMessage = Static<
  typeof DescribeValidDBInstanceModificationsMessageSchema
>

export const FailoverDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A DB cluster identifier to force a failover for. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
        }),
      ]),
    ),
    TargetDBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the instance to promote to the primary instance.</p> <p>You must specify the instance identifier for an Read Replica in the DB cluster. For example, <code>mydbcluster-replica1</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'FailoverDBClusterMessage' },
)

export type FailoverDBClusterMessage = Static<typeof FailoverDBClusterMessageSchema>

export const FailoverGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description:
          "<p>Identifier of the Neptune global database that should be failed over. The identifier is the unique key assigned by the user when the Neptune global database was created. In other words, it's the name of the global database that you want to fail over.</p> <p>Constraints: Must match the identifier of an existing Neptune global database.</p>",
      }),
    ]),
    TargetDbClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to primary for the global database.',
      }),
    ]),
  },
  { ref: 'FailoverGlobalClusterMessage' },
)

export type FailoverGlobalClusterMessage = Static<typeof FailoverGlobalClusterMessageSchema>

export const KeyListSchema = Type.Array(StringSchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Neptune resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'This parameter is not currently supported.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceMessage' },
)

export type ListTagsForResourceMessage = Static<typeof ListTagsForResourceMessageSchema>

export const ModifyDBClusterEndpointMessageSchema = Type.Object(
  {
    DBClusterEndpointIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the endpoint to modify. This parameter is stored as a lowercase string.',
      }),
    ]),
    EndpointType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        }),
      ]),
    ),
    StaticMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'List of DB instance identifiers that are part of the custom endpoint group.',
        }),
      ]),
    ),
    ExcludedMembers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        }),
      ]),
    ),
  },
  { ref: 'ModifyDBClusterEndpointMessage' },
)

export type ModifyDBClusterEndpointMessage = Static<typeof ModifyDBClusterEndpointMessageSchema>

export const ModifyDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The DB cluster identifier for the cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      }),
    ]),
    NewDBClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>The first character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A value that specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is set to <code>false</code>, changes to the DB cluster are applied during the next maintenance window.</p> <p>The <code>ApplyImmediately</code> parameter only affects <code>NewDBClusterIdentifier</code> values. If you set the <code>ApplyImmediately</code> parameter value to false, then changes to <code>NewDBClusterIdentifier</code> values are applied during the next maintenance window. All other changes are applied immediately, regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days for which automated backups are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        }),
      ]),
    ),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the DB cluster parameter group to use for the DB cluster.',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description: 'A list of VPC security groups that the DB cluster will belong to.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>Not supported by Neptune.</i> ' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    CloudwatchLogsExportConfiguration: Type.Optional(
      Type.Intersect([
        CloudwatchLogsExportConfigurationSchema,
        Type.Any({
          description:
            'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to true.</p> <p>For a list of valid engine versions, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html">Engine Releases for Amazon Neptune</a>, or call <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.</p>',
        }),
      ]),
    ),
    AllowMajorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>A value that indicates whether upgrades between different major versions are allowed.</p> <p>Constraints: You must set the allow-major-version-upgrade flag when providing an <code>EngineVersion</code> parameter that uses a different major version than the DB cluster's current version.</p>",
        }),
      ]),
    ),
    DBInstanceParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The name of the DB parameter group to apply to all instances of the DB cluster. </p> <note> <p>When you apply a parameter group using <code>DBInstanceParameterGroupName</code>, parameter changes aren't applied during the next maintenance window but instead are applied immediately.</p> </note> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as the target DB cluster version.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is only valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter.</p> </li> </ul>",
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
        }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the DB cluster that is created.</i> ',
        }),
      ]),
    ),
    ServerlessV2ScalingConfiguration: Type.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { ref: 'ModifyDBClusterMessage' },
)

export type ModifyDBClusterMessage = Static<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DB cluster parameter group to modify.' }),
    ]),
    Parameters: Type.Intersect([
      ParametersListSchema,
      Type.Any({
        description: 'A list of parameters in the DB cluster parameter group to modify.',
      }),
    ]),
  },
  { ref: 'ModifyDBClusterParameterGroupMessage' },
)

export type ModifyDBClusterParameterGroupMessage = Static<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = Type.Object(
  {
    DBClusterSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier for the DB cluster snapshot to modify the attributes for.',
      }),
    ]),
    AttributeName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p>',
      }),
    ]),
    ValuesToAdd: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts.</p>",
        }),
      ]),
    ),
    ValuesToRemove: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({
          description:
            '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon account identifiers, or <code>all</code> to remove authorization for any Amazon account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ModifyDBClusterSnapshotAttributeMessage' },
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
          '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      }),
    ]),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Not supported by Neptune.' }),
      ]),
    ),
    DBInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new compute and memory capacity of the DB instance, for example, <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Regions.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless <code>ApplyImmediately</code> is specified as <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you specify <code>true</code> for the <code>ApplyImmediately</code> parameter.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetGroup</code> </p>',
        }),
      ]),
    ),
    DBSecurityGroups: Type.Optional(
      Type.Intersect([
        DBSecurityGroupNameListSchema,
        Type.Any({
          description:
            "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DBSecurityGroups.</p> </li> </ul>",
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            '<p>A list of EC2 VPC security groups to authorize on this DB instance. This change is asynchronously applied as soon as possible.</p> <p>Not applicable. The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VpcSecurityGroupIds.</p> </li> </ul>',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance.</p> <p> If this parameter is set to <code>false</code>, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    DBParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The name of the DB parameter group to apply to the DB instance. Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. The db instance will NOT be rebooted automatically and the parameter changes will NOT be applied during the next maintenance window.</p> <p>Default: Uses existing setting</p> <p>Constraints: The DB parameter group must be in the same DB parameter group family as this DB instance.</p>",
        }),
      ]),
    ),
    BackupRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Not applicable. The retention period for automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: Uses existing setting</p>',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The daily time range during which automated backups are created if automated backups are enabled.</p> <p>Not applicable. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format hh24:mi-hh24:mi</p> </li> <li> <p>Must be in Universal Time Coordinated (UTC)</p> </li> <li> <p>Must not conflict with the preferred maintenance window</p> </li> <li> <p>Must be at least 30 minutes</p> </li> </ul>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter doesn't result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter will cause a reboot of the DB instance. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>",
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Specifies if the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the database engine to upgrade to. Currently, setting this parameter has no effect. To upgrade your database engine to the most recent release, use the <a>ApplyPendingMaintenanceAction</a> API.',
        }),
      ]),
    ),
    AllowMajorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Indicates that major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.",
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            " Indicates that minor version upgrades are applied automatically to the DB instance during the maintenance window. Changing this parameter doesn't result in an outage except in the following case and the change is asynchronously applied as soon as possible. An outage will result if this parameter is set to <code>true</code> during the maintenance window, and a newer minor version is available, and Neptune has enabled auto patching for that engine version.",
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported by Neptune.' })]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The new Provisioned IOPS (I/O operations per second) value for the instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is set to <code>true</code> for this request.</p> <p>Default: Uses existing setting</p>",
        }),
      ]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    NewDBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The new DB instance identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot will occur immediately if you set <code>Apply Immediately</code> to true, or will occur during the next maintenance window if <code>Apply Immediately</code> to false. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported.' })]),
    ),
    TdeCredentialArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN from the key store with which to associate the instance for TDE encryption.',
        }),
      ]),
    ),
    TdeCredentialPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The password for the given ARN from the key store in order to access the device.',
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
    Domain: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported.' })]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'True to copy all tags from the DB instance to snapshots of the DB instance, and otherwise false. The default is false.',
        }),
      ]),
    ),
    MonitoringInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>',
        }),
      ]),
    ),
    DBPortNumber: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>Your database will restart when you change the <code>DBPortNumber</code> value regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p> Default: <code>8182</code> </p>',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'This flag should no longer be used.', deprecated: true }),
      ]),
    ),
    MonitoringRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ARN for the IAM role that permits Neptune to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        }),
      ]),
    ),
    DomainIAMRoleName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported' })]),
    ),
    PromotionTier: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the order in which a Read Replica is promoted to the primary instance after a failure of the existing primary instance.</p> <p>Default: 1</p> <p>Valid Values: 0 - 15</p>',
        }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>You can enable IAM database authentication for the following database engines</p> <p>Not applicable. Mapping Amazon IAM accounts to database accounts is managed by the DB cluster. For more information, see <a>ModifyDBCluster</a>.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    EnablePerformanceInsights: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    PerformanceInsightsKMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    CloudwatchLogsExportConfiguration: Type.Optional(
      Type.Intersect([
        CloudwatchLogsExportConfigurationSchema,
        Type.Any({
          description:
            'The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection is disabled. See <a href="https://docs.aws.amazon.com/neptune/latest/userguide/manage-console-instances-delete.html">Deleting a DB Instance</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyDBInstanceMessage' },
)

export type ModifyDBInstanceMessage = Static<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBParameterGroupMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
    ]),
    Parameters: Type.Intersect([
      ParametersListSchema,
      Type.Any({
        description:
          '<p>An array of parameter names, values, and the apply method for the parameter update. At least one parameter name, value, and apply method must be supplied; subsequent arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the immediate value with dynamic parameters only. You can use the pending-reboot value for both dynamic and static parameters, and changes are applied when you reboot the DB instance without failover.</p> </note>',
      }),
    ]),
  },
  { ref: 'ModifyDBParameterGroupMessage' },
)

export type ModifyDBParameterGroupMessage = Static<typeof ModifyDBParameterGroupMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = Type.Object(
  {
    DBSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mySubnetgroup</code> </p>",
      }),
    ]),
    DBSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for the DB subnet group.' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'The EC2 subnet IDs for the DB subnet group.' }),
    ]),
  },
  { ref: 'ModifyDBSubnetGroupMessage' },
)

export type ModifyDBSubnetGroupMessage = Static<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the event notification subscription.' }),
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
            '<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. if this value is not specified, all events are returned.</p> <p>Valid values: db-instance | db-parameter-group | db-security-group | db-snapshot</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            ' A list of event categories for a SourceType that you want to subscribe to. You can see a list of the categories for a given SourceType by using the <b>DescribeEventCategories</b> action.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: ' A Boolean value; set to <b>true</b> to activate the subscription.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyEventSubscriptionMessage' },
)

export type ModifyEventSubscriptionMessage = Static<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description:
          '<p>The DB cluster identifier for the global cluster being modified. This parameter is not case-sensitive.</p> <p>Constraints: Must match the identifier of an existing global database cluster.</p>',
      }),
    ]),
    NewGlobalClusterIdentifier: Type.Optional(
      Type.Intersect([
        GlobalClusterIdentifierSchema,
        Type.Any({
          description:
            "<p>A new cluster identifier to assign to the global database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Indicates whether the global database has deletion protection enabled. The global database cannot be deleted when deletion protection is enabled.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version number of the database engine to which you want to upgrade. Changing this parameter will result in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>To list all of the available Neptune engine versions, use the following command:</p>',
        }),
      ]),
    ),
    AllowMajorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>A value that indicates whether major version upgrades are allowed.</p> <p>Constraints: You must allow major version upgrades if you specify a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version, so you will need to apply any custom parameter groups after completing the upgrade.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ModifyGlobalClusterMessage' },
)

export type ModifyGlobalClusterMessage = Static<typeof ModifyGlobalClusterMessageSchema>

export const PromoteReadReplicaDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Not supported.' }),
    ]),
  },
  { ref: 'PromoteReadReplicaDBClusterMessage' },
)

export type PromoteReadReplicaDBClusterMessage = Static<
  typeof PromoteReadReplicaDBClusterMessageSchema
>

export const RebootDBInstanceMessageSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
      }),
    ]),
    ForceFailover: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p> When <code>true</code>, the reboot is conducted through a MultiAZ failover.</p> <p>Constraint: You can't specify <code>true</code> if the instance is not configured for MultiAZ.</p>",
        }),
      ]),
    ),
  },
  { ref: 'RebootDBInstanceMessage' },
)

export type RebootDBInstanceMessage = Static<typeof RebootDBInstanceMessageSchema>

export const RemoveFromGlobalClusterMessageSchema = Type.Object(
  {
    GlobalClusterIdentifier: Type.Intersect([
      GlobalClusterIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the Neptune global database from which to detach the specified Neptune DB cluster.',
      }),
    ]),
    DbClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) identifying the cluster to be detached from the Neptune global database cluster.',
      }),
    ]),
  },
  { ref: 'RemoveFromGlobalClusterMessage' },
)

export type RemoveFromGlobalClusterMessage = Static<typeof RemoveFromGlobalClusterMessageSchema>

export const RemoveRoleFromDBClusterMessageSchema = Type.Object(
  {
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DB cluster to disassociate the IAM role from.' }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB cluster, for example <code>arn:aws:iam::123456789012:role/NeptuneAccessRole</code>.',
      }),
    ]),
    FeatureName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For the list of supported feature names, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/api-other-apis.html#DescribeDBEngineVersions">DescribeDBEngineVersions</a>.',
        }),
      ]),
    ),
  },
  { ref: 'RemoveRoleFromDBClusterMessage' },
)

export type RemoveRoleFromDBClusterMessage = Static<typeof RemoveRoleFromDBClusterMessageSchema>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the event notification subscription you want to remove a source identifier from.',
      }),
    ]),
    SourceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
      }),
    ]),
  },
  { ref: 'RemoveSourceIdentifierFromSubscriptionMessage' },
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
          'The Amazon Neptune resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/neptune/latest/UserGuide/tagging.ARN.html#tagging.ARN.Constructing"> Constructing an Amazon Resource Name (ARN)</a>.',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({ description: 'The tag key (name) of the tag to be removed.' }),
    ]),
  },
  { ref: 'RemoveTagsFromResourceMessage' },
)

export type RemoveTagsFromResourceMessage = Static<typeof RemoveTagsFromResourceMessageSchema>

export const ResetDBClusterParameterGroupMessageSchema = Type.Object(
  {
    DBClusterParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DB cluster parameter group to reset.' }),
    ]),
    ResetAllParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A value that is set to <code>true</code> to reset all parameters in the DB cluster parameter group to their default values, and <code>false</code> otherwise. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({
          description:
            "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is set to <code>true</code>.",
        }),
      ]),
    ),
  },
  { ref: 'ResetDBClusterParameterGroupMessage' },
)

export type ResetDBClusterParameterGroupMessage = Static<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const ResetDBParameterGroupMessageSchema = Type.Object(
  {
    DBParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      }),
    ]),
    ResetAllParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether (<code>true</code>) or not (<code>false</code>) to reset all parameters in the DB parameter group to default values.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({
          description:
            '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ResetDBParameterGroupMessage' },
)

export type ResetDBParameterGroupMessage = Static<typeof ResetDBParameterGroupMessageSchema>

export const RestoreDBClusterFromSnapshotMessageSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'Provides the list of EC2 Availability Zones that instances in the restored DB cluster can be created in.',
        }),
      ]),
    ),
    DBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
      }),
    ]),
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul>',
      }),
    ]),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p>',
      }),
    ]),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the database engine to use for the new DB cluster.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Not supported.' })]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description: 'A list of VPC security groups that the new DB cluster will belong to.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be assigned to the restored DB cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul>',
        }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
        }),
      ]),
    ),
    CopyTagsToSnapshot: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' <i>If set to <code>true</code>, tags are copied to any snapshot of the restored DB cluster that is created.</i> ',
        }),
      ]),
    ),
    ServerlessV2ScalingConfiguration: Type.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { ref: 'RestoreDBClusterFromSnapshotMessage' },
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
          '<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
      }),
    ]),
    RestoreType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p>",
        }),
      ]),
    ),
    SourceDBClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      }),
    ]),
    RestoreToTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter is not provided</p> </li> <li> <p>Cannot be specified if <code>UseLatestRestorableTime</code> parameter is true</p> </li> <li> <p>Cannot be specified if <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p>',
        }),
      ]),
    ),
    UseLatestRestorableTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A value that is set to <code>true</code> to restore the DB cluster to the latest restorable backup time, and <code>false</code> otherwise.</p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if <code>RestoreToTime</code> parameter is provided.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
        }),
      ]),
    ),
    DBSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
      ]),
    ),
    OptionGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' <i>(Not supported by Neptune)</i> ' }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description: 'A list of VPC security groups that the new DB cluster belongs to.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to be applied to the restored DB cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The KMS key identifier is the Amazon Resource Name (ARN) for the KMS encryption key. If you are restoring a DB cluster with the same Amazon account that owns the KMS encryption key used to encrypt the new DB cluster, then you can use the KMS key alias instead of the ARN for the KMS encryption key.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different than the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you do not specify a value for the <code>KmsKeyId</code> parameter, then the following will occur:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster is not encrypted, then the restored DB cluster is not encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that is not encrypted, then the restore request is rejected.</p>',
        }),
      ]),
    ),
    EnableIAMDatabaseAuthentication: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>True to enable mapping of Amazon Identity and Access Management (IAM) accounts to database accounts, and otherwise false.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    EnableCloudwatchLogsExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The list of logs that the restored DB cluster is to export to CloudWatch Logs.',
        }),
      ]),
    ),
    DBClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the DB cluster parameter group to associate with the new DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled. ",
        }),
      ]),
    ),
    ServerlessV2ScalingConfiguration: Type.Optional(ServerlessV2ScalingConfigurationSchema),
  },
  { ref: 'RestoreDBClusterToPointInTimeMessage' },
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
          'The DB cluster identifier of the Neptune DB cluster to be started. This parameter is stored as a lowercase string.',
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
          'The DB cluster identifier of the Neptune DB cluster to be stopped. This parameter is stored as a lowercase string.',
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
