import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DBClusterNotFoundFaultSchema = z.any().meta({ ref: 'DBClusterNotFoundFault' })

export type DBClusterNotFoundFault = z.infer<typeof DBClusterNotFoundFaultSchema>

export const DBClusterRoleAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterRoleAlreadyExistsFault' })

export type DBClusterRoleAlreadyExistsFault = z.infer<typeof DBClusterRoleAlreadyExistsFaultSchema>

export const InvalidDBClusterStateFaultSchema = z.any().meta({ ref: 'InvalidDBClusterStateFault' })

export type InvalidDBClusterStateFault = z.infer<typeof InvalidDBClusterStateFaultSchema>

export const DBClusterRoleQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterRoleQuotaExceededFault' })

export type DBClusterRoleQuotaExceededFault = z.infer<typeof DBClusterRoleQuotaExceededFaultSchema>

export const DBInstanceNotFoundFaultSchema = z.any().meta({ ref: 'DBInstanceNotFoundFault' })

export type DBInstanceNotFoundFault = z.infer<typeof DBInstanceNotFoundFaultSchema>

export const DBInstanceRoleAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceRoleAlreadyExistsFault' })

export type DBInstanceRoleAlreadyExistsFault = z.infer<
  typeof DBInstanceRoleAlreadyExistsFaultSchema
>

export const InvalidDBInstanceStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBInstanceStateFault' })

export type InvalidDBInstanceStateFault = z.infer<typeof InvalidDBInstanceStateFaultSchema>

export const DBInstanceRoleQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceRoleQuotaExceededFault' })

export type DBInstanceRoleQuotaExceededFault = z.infer<
  typeof DBInstanceRoleQuotaExceededFaultSchema
>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const SourceIdsListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'SourceIdsList' })

export type SourceIdsList = z.infer<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'EventCategoriesList' })

export type EventCategoriesList = z.infer<typeof EventCategoriesListSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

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
              'The Amazon Web Services customer account associated with the RDS event notification subscription.',
          }),
      )
      .exactOptional(),
    CustSubscriptionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The RDS event notification subscription Id.' }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The topic ARN of the RDS event notification subscription.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the RDS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that RDS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          }),
      )
      .exactOptional(),
    SubscriptionCreationTime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The time the RDS event notification subscription was created.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The source type for the RDS event notification subscription.' }),
      )
      .exactOptional(),
    SourceIdsList: z
      .intersection(
        SourceIdsListSchema,
        z
          .any()
          .meta({
            description: 'A list of source IDs for the RDS event notification subscription.',
          }),
      )
      .exactOptional(),
    EventCategoriesList: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description: 'A list of event categories for the RDS event notification subscription.',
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
      'Contains the results of a successful invocation of the <code>DescribeEventSubscriptions</code> action.',
  })
  .meta({ ref: 'EventSubscription' })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

export const AddSourceIdentifierToSubscriptionResultSchema = z
  .object({ EventSubscription: EventSubscriptionSchema.exactOptional() })
  .meta({ ref: 'AddSourceIdentifierToSubscriptionResult' })

export type AddSourceIdentifierToSubscriptionResult = z.infer<
  typeof AddSourceIdentifierToSubscriptionResultSchema
>

export const SubscriptionNotFoundFaultSchema = z.any().meta({ ref: 'SubscriptionNotFoundFault' })

export type SubscriptionNotFoundFault = z.infer<typeof SubscriptionNotFoundFaultSchema>

export const SourceNotFoundFaultSchema = z.any().meta({ ref: 'SourceNotFoundFault' })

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
              "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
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
              "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Metadata assigned to an Amazon RDS resource consisting of a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const DBSnapshotNotFoundFaultSchema = z.any().meta({ ref: 'DBSnapshotNotFoundFault' })

export type DBSnapshotNotFoundFault = z.infer<typeof DBSnapshotNotFoundFaultSchema>

export const DBProxyNotFoundFaultSchema = z.any().meta({ ref: 'DBProxyNotFoundFault' })

export type DBProxyNotFoundFault = z.infer<typeof DBProxyNotFoundFaultSchema>

export const DBProxyTargetGroupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBProxyTargetGroupNotFoundFault' })

export type DBProxyTargetGroupNotFoundFault = z.infer<typeof DBProxyTargetGroupNotFoundFaultSchema>

export const BlueGreenDeploymentNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'BlueGreenDeploymentNotFoundFault' })

export type BlueGreenDeploymentNotFoundFault = z.infer<
  typeof BlueGreenDeploymentNotFoundFaultSchema
>

export const TStampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'TStamp' })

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
              'The type of pending maintenance action that is available for the resource. Valid actions are <code>system-update</code>, <code>db-upgrade</code>, <code>hardware-maintenance</code>, and <code>ca-certificate-rotation</code>.',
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
              'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date.',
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
              '<p>The date when the maintenance action is automatically applied.</p> <p>On this date, the maintenance action is applied to the resource as soon as possible, regardless of the maintenance window for the resource. There might be a delay of one or more days from this date before the maintenance action is applied.</p>',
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
              'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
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
  .meta({ ref: 'PendingMaintenanceAction' })

export type PendingMaintenanceAction = z.infer<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = z
  .array(z.intersection(PendingMaintenanceActionSchema, z.any()))
  .meta({ ref: 'PendingMaintenanceActionDetails' })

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
  .meta({ ref: 'ResourcePendingMaintenanceActions' })

export type ResourcePendingMaintenanceActions = z.infer<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResultSchema = z
  .object({
    ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema.exactOptional(),
  })
  .meta({ ref: 'ApplyPendingMaintenanceActionResult' })

export type ApplyPendingMaintenanceActionResult = z.infer<
  typeof ApplyPendingMaintenanceActionResultSchema
>

export const ResourceNotFoundFaultSchema = z.any().meta({ ref: 'ResourceNotFoundFault' })

export type ResourceNotFoundFault = z.infer<typeof ResourceNotFoundFaultSchema>

export const EC2SecurityGroupSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the status of the EC2 security group. Status can be "authorizing", "authorized", "revoking", and "revoked".',
          }),
      )
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the EC2 security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the id of the EC2 security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Web Services ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>AuthorizeDBSecurityGroupIngress</code> </p> </li> <li> <p> <code>DescribeDBSecurityGroups</code> </p> </li> <li> <p> <code>RevokeDBSecurityGroupIngress</code> </p> </li> </ul>',
  })
  .meta({ ref: 'EC2SecurityGroup' })

export type EC2SecurityGroup = z.infer<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = z
  .array(z.intersection(EC2SecurityGroupSchema, z.any()))
  .meta({ ref: 'EC2SecurityGroupList' })

export type EC2SecurityGroupList = z.infer<typeof EC2SecurityGroupListSchema>

export const IPRangeSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the status of the IP range. Status can be "authorizing", "authorized", "revoking", and "revoked".',
          }),
      )
      .exactOptional(),
    CIDRIP: z
      .intersection(StringSchema, z.any().meta({ description: 'Specifies the IP range.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.',
  })
  .meta({ ref: 'IPRange' })

export type IPRange = z.infer<typeof IPRangeSchema>

export const IPRangeListSchema = z
  .array(z.intersection(IPRangeSchema, z.any()))
  .meta({ ref: 'IPRangeList' })

export type IPRangeList = z.infer<typeof IPRangeListSchema>

export const DBSecurityGroupSchema = z
  .object({
    OwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the Amazon Web Services ID of the owner of a specific DB security group.',
          }),
      )
      .exactOptional(),
    DBSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the DB security group.' }),
      )
      .exactOptional(),
    DBSecurityGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the description of the DB security group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VpcId of the DB security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroups: z
      .intersection(
        EC2SecurityGroupListSchema,
        z.any().meta({ description: 'Contains a list of <code>EC2SecurityGroup</code> elements.' }),
      )
      .exactOptional(),
    IPRanges: z
      .intersection(
        IPRangeListSchema,
        z.any().meta({ description: 'Contains a list of <code>IPRange</code> elements.' }),
      )
      .exactOptional(),
    DBSecurityGroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB security group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details for an Amazon RDS DB security group.</p> <p>This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.</p>',
  })
  .meta({ ref: 'DBSecurityGroup' })

export type DBSecurityGroup = z.infer<typeof DBSecurityGroupSchema>

export const AuthorizeDBSecurityGroupIngressResultSchema = z
  .object({ DBSecurityGroup: DBSecurityGroupSchema.exactOptional() })
  .meta({ ref: 'AuthorizeDBSecurityGroupIngressResult' })

export type AuthorizeDBSecurityGroupIngressResult = z.infer<
  typeof AuthorizeDBSecurityGroupIngressResultSchema
>

export const DBSecurityGroupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBSecurityGroupNotFoundFault' })

export type DBSecurityGroupNotFoundFault = z.infer<typeof DBSecurityGroupNotFoundFaultSchema>

export const InvalidDBSecurityGroupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBSecurityGroupStateFault' })

export type InvalidDBSecurityGroupStateFault = z.infer<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'AuthorizationAlreadyExistsFault' })

export type AuthorizationAlreadyExistsFault = z.infer<typeof AuthorizationAlreadyExistsFaultSchema>

export const AuthorizationQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'AuthorizationQuotaExceededFault' })

export type AuthorizationQuotaExceededFault = z.infer<typeof AuthorizationQuotaExceededFaultSchema>

export const DBClusterBacktrackSchema = z
  .object({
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
    BacktrackIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the backtrack identifier.' }),
      )
      .exactOptional(),
    BacktrackTo: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of the time to which the DB cluster was backtracked.',
          }),
      )
      .exactOptional(),
    BacktrackedFrom: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of the time from which the DB cluster was backtracked.',
          }),
      )
      .exactOptional(),
    BacktrackRequestCreationTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The timestamp of the time at which the backtrack was requested.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the backtrack. This property returns one of the following values:</p> <ul> <li> <p> <code>applying</code> - The backtrack is currently being applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>completed</code> - The backtrack has successfully been applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>failed</code> - An error occurred while the backtrack was applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>pending</code> - The backtrack is currently pending application to or rollback from the DB cluster.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>DescribeDBClusterBacktracks</code> action.',
  })
  .meta({ ref: 'DBClusterBacktrack' })

export type DBClusterBacktrack = z.infer<typeof DBClusterBacktrackSchema>

export const StringListSchema = z.array(StringSchema).meta({ ref: 'StringList' })

export type StringList = z.infer<typeof StringListSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ExportSourceTypeSchema = z
  .enum(['SNAPSHOT', 'CLUSTER'])
  .meta({ ref: 'ExportSourceType' })

export type ExportSourceType = z.infer<typeof ExportSourceTypeSchema>

export const ExportTaskSchema = z
  .object({
    ExportTaskIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the snapshot or cluster export task. This ID isn't an identifier for the Amazon S3 bucket where the data is exported.",
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.',
          }),
      )
      .exactOptional(),
    ExportOnly: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data exported from the snapshot or cluster. Valid values are the following:</p> <ul> <li> <p> <code>database</code> - Export all the data from a specified database.</p> </li> <li> <p> <code>database.table</code> <i>table-name</i> - Export a table of the snapshot or cluster. This format is valid only for RDS for MySQL, RDS for MariaDB, and Aurora MySQL.</p> </li> <li> <p> <code>database.schema</code> <i>schema-name</i> - Export a database schema of the snapshot or cluster. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> <li> <p> <code>database.schema.table</code> <i>table-name</i> - Export a table of the database schema. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SnapshotTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time that the snapshot was created.' }),
      )
      .exactOptional(),
    TaskStartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time that the snapshot or cluster export task started.' }),
      )
      .exactOptional(),
    TaskEndTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time that the snapshot or cluster export task ended.' }),
      )
      .exactOptional(),
    S3Bucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon S3 bucket that the snapshot or cluster is exported to.',
          }),
      )
      .exactOptional(),
    S3Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket prefix that is the file name and path of the exported data.',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IAM role that is used to write to Amazon S3 when exporting a snapshot or cluster.',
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
              "The key identifier of the Amazon Web Services KMS key that is used to encrypt the data when it's exported to Amazon S3. The KMS key identifier is its key ARN, key ID, alias ARN, or alias name. The IAM role used for the export must have encryption and decryption permissions to use this KMS key.",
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
              '<p>The progress status of the export task. The status can be one of the following:</p> <ul> <li> <p> <code>CANCELED</code> </p> </li> <li> <p> <code>CANCELING</code> </p> </li> <li> <p> <code>COMPLETE</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>STARTING</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The progress of the snapshot or cluster export task as a percentage.',
          }),
      )
      .exactOptional(),
    TotalExtractedDataInGB: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total amount of data exported, in gigabytes.' }),
      )
      .exactOptional(),
    FailureCause: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reason the export failed, if it failed.' }),
      )
      .exactOptional(),
    WarningMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A warning about the snapshot or cluster export task.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        ExportSourceTypeSchema,
        z.any().meta({ description: 'The type of source for the export.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of a snapshot or cluster export to Amazon S3.</p> <p>This data type is used as a response element in the <code>DescribeExportTasks</code> action.</p>',
  })
  .meta({ ref: 'ExportTask' })

export type ExportTask = z.infer<typeof ExportTaskSchema>

export const ExportTaskNotFoundFaultSchema = z.any().meta({ ref: 'ExportTaskNotFoundFault' })

export type ExportTaskNotFoundFault = z.infer<typeof ExportTaskNotFoundFaultSchema>

export const InvalidExportTaskStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidExportTaskStateFault' })

export type InvalidExportTaskStateFault = z.infer<typeof InvalidExportTaskStateFaultSchema>

export const DBClusterParameterGroupSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB cluster parameter group.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the DB parameter group family that this DB cluster parameter group is compatible with.',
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
      '<p>Contains the details of an Amazon RDS DB cluster parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBClusterParameterGroups</code> action.</p>',
  })
  .meta({ ref: 'DBClusterParameterGroup' })

export type DBClusterParameterGroup = z.infer<typeof DBClusterParameterGroupSchema>

export const CopyDBClusterParameterGroupResultSchema = z
  .object({ DBClusterParameterGroup: DBClusterParameterGroupSchema.exactOptional() })
  .meta({ ref: 'CopyDBClusterParameterGroupResult' })

export type CopyDBClusterParameterGroupResult = z.infer<
  typeof CopyDBClusterParameterGroupResultSchema
>

export const DBParameterGroupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBParameterGroupNotFoundFault' })

export type DBParameterGroupNotFoundFault = z.infer<typeof DBParameterGroupNotFoundFaultSchema>

export const DBParameterGroupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBParameterGroupQuotaExceededFault' })

export type DBParameterGroupQuotaExceededFault = z.infer<
  typeof DBParameterGroupQuotaExceededFaultSchema
>

export const DBParameterGroupAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBParameterGroupAlreadyExistsFault' })

export type DBParameterGroupAlreadyExistsFault = z.infer<
  typeof DBParameterGroupAlreadyExistsFaultSchema
>

export const AvailabilityZonesSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'AvailabilityZones' })

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const TagListSchema = z
  .array(z.intersection(TagSchema, z.any()))
  .meta({
    description:
      'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
  })
  .meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const DBClusterSnapshotSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'Provides the list of Availability Zones (AZs) where instances in the DB cluster snapshot can be restored.',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the identifier for the DB cluster snapshot.' }),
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
        z
          .any()
          .meta({
            description: 'Specifies the name of the database engine for this DB cluster snapshot.',
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Provides the engine mode of the database engine for this DB cluster snapshot.',
          }),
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
        z
          .any()
          .meta({
            description:
              '<p>Specifies the status of this DB cluster snapshot. Valid statuses are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>copying</code> </p> </li> <li> <p> <code>creating</code> </p> </li> </ul>',
          }),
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
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the master username for this DB cluster snapshot.' }),
      )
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
              '<p>If <code>StorageEncrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB cluster snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    DBClusterSnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the Amazon Resource Name (ARN) for the DB cluster snapshot.',
          }),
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
              'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
    DBSystemId: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage type associated with the DB cluster snapshot.</p> <p>This setting is only for Aurora DB clusters.</p>',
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
              'Specifies the resource ID of the DB cluster that this DB cluster snapshot was created from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details for an Amazon RDS DB cluster snapshot</p> <p>This data type is used as a response element in the <code>DescribeDBClusterSnapshots</code> action.</p>',
  })
  .meta({ ref: 'DBClusterSnapshot' })

export type DBClusterSnapshot = z.infer<typeof DBClusterSnapshotSchema>

export const CopyDBClusterSnapshotResultSchema = z
  .object({ DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional() })
  .meta({ ref: 'CopyDBClusterSnapshotResult' })

export type CopyDBClusterSnapshotResult = z.infer<typeof CopyDBClusterSnapshotResultSchema>

export const DBClusterSnapshotAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterSnapshotAlreadyExistsFault' })

export type DBClusterSnapshotAlreadyExistsFault = z.infer<
  typeof DBClusterSnapshotAlreadyExistsFaultSchema
>

export const DBClusterSnapshotNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterSnapshotNotFoundFault' })

export type DBClusterSnapshotNotFoundFault = z.infer<typeof DBClusterSnapshotNotFoundFaultSchema>

export const InvalidDBClusterSnapshotStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBClusterSnapshotStateFault' })

export type InvalidDBClusterSnapshotStateFault = z.infer<
  typeof InvalidDBClusterSnapshotStateFaultSchema
>

export const SnapshotQuotaExceededFaultSchema = z.any().meta({ ref: 'SnapshotQuotaExceededFault' })

export type SnapshotQuotaExceededFault = z.infer<typeof SnapshotQuotaExceededFaultSchema>

export const KMSKeyNotAccessibleFaultSchema = z.any().meta({ ref: 'KMSKeyNotAccessibleFault' })

export type KMSKeyNotAccessibleFault = z.infer<typeof KMSKeyNotAccessibleFaultSchema>

export const DBParameterGroupSchema = z
  .object({
    DBParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB parameter group.' }),
      )
      .exactOptional(),
    DBParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the DB parameter group family that this DB parameter group is compatible with.',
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
      '<p>Contains the details of an Amazon RDS DB parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBParameterGroups</code> action.</p>',
  })
  .meta({ ref: 'DBParameterGroup' })

export type DBParameterGroup = z.infer<typeof DBParameterGroupSchema>

export const CopyDBParameterGroupResultSchema = z
  .object({ DBParameterGroup: DBParameterGroupSchema.exactOptional() })
  .meta({ ref: 'CopyDBParameterGroupResult' })

export type CopyDBParameterGroupResult = z.infer<typeof CopyDBParameterGroupResultSchema>

export const IntegerOptionalSchema = z.int().meta({ ref: 'IntegerOptional' })

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const ProcessorFeatureSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value of a processor feature name.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the processor features of a DB instance class.</p> <p>To specify the number of CPU cores, use the <code>coreCount</code> feature name for the <code>Name</code> parameter. To specify the number of threads per core, use the <code>threadsPerCore</code> feature name for the <code>Name</code> parameter.</p> <p>You can set the processor features of the DB instance class for a DB instance when you call one of the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromS3</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul> <p>You can view the valid processor values for a particular instance class by calling the <code>DescribeOrderableDBInstanceOptions</code> action and specifying the instance class for the <code>DBInstanceClass</code> parameter.</p> <p>In addition, you can use the following actions for DB instance class processor information:</p> <ul> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribeDBSnapshots</code> </p> </li> <li> <p> <code>DescribeValidDBInstanceModifications</code> </p> </li> </ul> <p>If you call <code>DescribeDBInstances</code>, <code>ProcessorFeature</code> returns non-null values only if the following conditions are met:</p> <ul> <li> <p>You are accessing an Oracle DB instance.</p> </li> <li> <p>Your Oracle DB instance class supports configuring the number of CPU cores and threads per core.</p> </li> <li> <p>The current number CPU cores and threads is set to a non-default value.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  })
  .meta({ ref: 'ProcessorFeature' })

export type ProcessorFeature = z.infer<typeof ProcessorFeatureSchema>

export const ProcessorFeatureListSchema = z
  .array(z.intersection(ProcessorFeatureSchema, z.any()))
  .meta({ ref: 'ProcessorFeatureList' })

export type ProcessorFeatureList = z.infer<typeof ProcessorFeatureListSchema>

export const DBSnapshotSchema = z
  .object({
    DBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the identifier for the DB snapshot.' }),
      )
      .exactOptional(),
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the DB instance identifier of the DB instance this DB snapshot was created from.',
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
              'Specifies when the snapshot was taken in Coordinated Universal Time (UTC). Changes for the copy when the snapshot is copied.',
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
        z.any().meta({ description: 'Specifies the status of this DB snapshot.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the port that the database engine was listening on at the time of the snapshot.',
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
              'Specifies the name of the Availability Zone the DB instance was located in at the time of the DB snapshot.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VPC ID associated with the DB snapshot.' }),
      )
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time in Coordinated Universal Time (UTC) when the DB instance, from which the snapshot was taken, was created.',
          }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the master username for the DB snapshot.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the version of the database engine.' }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'License model information for the restored DB instance.' }),
      )
      .exactOptional(),
    SnapshotType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the type of the DB snapshot.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Provisioned IOPS (I/O operations per second) value of the DB instance at the time of the snapshot.',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the option group name for the DB snapshot.' }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The percentage of the estimated data that has been transferred.' }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region that the DB snapshot was created in or copied from.',
          }),
      )
      .exactOptional(),
    SourceDBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The DB snapshot Amazon Resource Name (ARN) that the DB snapshot was copied from. It only has a value in the case of a cross-account or cross-Region copy.',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the storage type associated with DB snapshot.' }),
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
    Encrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the DB snapshot is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>Encrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    DBSnapshotArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB snapshot.' }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone of the DB snapshot. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for snapshots taken from Microsoft SQL Server DB instances that were created with a time zone specified.',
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
              'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance when the DB snapshot was created.',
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
              "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
    OriginalSnapshotCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the time of the CreateDBSnapshot operation in Coordinated Universal Time (UTC). Doesn't change when the snapshot is copied.",
          }),
      )
      .exactOptional(),
    SnapshotDatabaseTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The timestamp of the most recent transaction applied to the database that you're backing up. Thus, if you restore a snapshot, SnapshotDatabaseTime is the most recent transaction in the restored DB instance. In contrast, originalSnapshotCreateTime specifies the system time that the snapshot completed.</p> <p>If you back up a read replica, you can determine the replica lag by comparing SnapshotDatabaseTime with originalSnapshotCreateTime. For example, if originalSnapshotCreateTime is two hours later than SnapshotDatabaseTime, then the replica lag is two hours.</p>",
          }),
      )
      .exactOptional(),
    SnapshotTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies where manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Specifies the storage throughput for the DB snapshot.' }),
      )
      .exactOptional(),
    DBSystemId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. The Oracle SID is also the name of your CDB.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon RDS DB snapshot.</p> <p>This data type is used as a response element in the <code>DescribeDBSnapshots</code> action.</p>',
  })
  .meta({ ref: 'DBSnapshot' })

export type DBSnapshot = z.infer<typeof DBSnapshotSchema>

export const CopyDBSnapshotResultSchema = z
  .object({ DBSnapshot: DBSnapshotSchema.exactOptional() })
  .meta({ ref: 'CopyDBSnapshotResult' })

export type CopyDBSnapshotResult = z.infer<typeof CopyDBSnapshotResultSchema>

export const DBSnapshotAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBSnapshotAlreadyExistsFault' })

export type DBSnapshotAlreadyExistsFault = z.infer<typeof DBSnapshotAlreadyExistsFaultSchema>

export const InvalidDBSnapshotStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBSnapshotStateFault' })

export type InvalidDBSnapshotStateFault = z.infer<typeof InvalidDBSnapshotStateFaultSchema>

export const CustomAvailabilityZoneNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'CustomAvailabilityZoneNotFoundFault' })

export type CustomAvailabilityZoneNotFoundFault = z.infer<
  typeof CustomAvailabilityZoneNotFoundFaultSchema
>

export const OptionSettingSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the option that has settings that you can set.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current value of the option setting.' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default value of the option setting.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the option setting.' }),
      )
      .exactOptional(),
    ApplyType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DB engine specific parameter type.' }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The data type of the option setting.' }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The allowed values of the option setting.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that, when true, indicates the option setting can be modified from the default.',
          }),
      )
      .exactOptional(),
    IsCollection: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates if the option setting is part of a collection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
  })
  .meta({ ref: 'OptionSetting' })

export type OptionSetting = z.infer<typeof OptionSettingSchema>

export const OptionSettingConfigurationListSchema = z
  .array(z.intersection(OptionSettingSchema, z.any()))
  .meta({ ref: 'OptionSettingConfigurationList' })

export type OptionSettingConfigurationList = z.infer<typeof OptionSettingConfigurationListSchema>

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
  .meta({
    description:
      '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul>',
  })
  .meta({ ref: 'DBSecurityGroupMembership' })

export type DBSecurityGroupMembership = z.infer<typeof DBSecurityGroupMembershipSchema>

export const DBSecurityGroupMembershipListSchema = z
  .array(z.intersection(DBSecurityGroupMembershipSchema, z.any()))
  .meta({ ref: 'DBSecurityGroupMembershipList' })

export type DBSecurityGroupMembershipList = z.infer<typeof DBSecurityGroupMembershipListSchema>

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
        z
          .any()
          .meta({
            description:
              '<p>The membership status of the VPC security group.</p> <p>Currently, the only valid status is <code>active</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element for queries on VPC security group membership.',
  })
  .meta({ ref: 'VpcSecurityGroupMembership' })

export type VpcSecurityGroupMembership = z.infer<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = z
  .array(z.intersection(VpcSecurityGroupMembershipSchema, z.any()))
  .meta({ ref: 'VpcSecurityGroupMembershipList' })

export type VpcSecurityGroupMembershipList = z.infer<typeof VpcSecurityGroupMembershipListSchema>

export const OptionSchema = z
  .object({
    OptionName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the option.' }))
      .exactOptional(),
    OptionDescription: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the option.' }))
      .exactOptional(),
    Persistent: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicate if this option is persistent.' }),
      )
      .exactOptional(),
    Permanent: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicate if this option is permanent.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'If required, the port configured for this option to use.' }),
      )
      .exactOptional(),
    OptionVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the option.' }))
      .exactOptional(),
    OptionSettings: z
      .intersection(
        OptionSettingConfigurationListSchema,
        z.any().meta({ description: 'The option settings for this option.' }),
      )
      .exactOptional(),
    DBSecurityGroupMemberships: z
      .intersection(
        DBSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'If the option requires access to a port, then this DB security group allows access to the port.',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupMemberships: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'If the option requires access to a port, then this VPC security group allows access to the port.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Option details.' })
  .meta({ ref: 'Option' })

export type Option = z.infer<typeof OptionSchema>

export const OptionsListSchema = z
  .array(z.intersection(OptionSchema, z.any()))
  .meta({ ref: 'OptionsList' })

export type OptionsList = z.infer<typeof OptionsListSchema>

export const OptionGroupSchema = z
  .object({
    OptionGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the option group.' }),
      )
      .exactOptional(),
    OptionGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides a description of the option group.' }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the name of the engine that this option group can be applied to.',
          }),
      )
      .exactOptional(),
    MajorEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Indicates the major engine version associated with this option group.',
          }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        OptionsListSchema,
        z.any().meta({ description: 'Indicates what options are available in the option group.' }),
      )
      .exactOptional(),
    AllowsVpcAndNonVpcInstanceMemberships: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this option group can be applied to both VPC and non-VPC instances. The value <code>true</code> indicates the option group can be applied to both VPC and non-VPC instances.',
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
              'If <b>AllowsVpcAndNonVpcInstanceMemberships</b> is <code>false</code>, this field is blank. If <b>AllowsVpcAndNonVpcInstanceMemberships</b> is <code>true</code> and this field is blank, then this option group can be applied to both VPC and non-VPC instances. If this field contains a value, then this option group can only be applied to instances that are in the VPC indicated by this field.',
          }),
      )
      .exactOptional(),
    OptionGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Specifies the Amazon Resource Name (ARN) for the option group.' }),
      )
      .exactOptional(),
    SourceOptionGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the option group from which this option group is copied.',
          }),
      )
      .exactOptional(),
    SourceAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Web Services account ID for the option group from which this option group is copied.',
          }),
      )
      .exactOptional(),
    CopyTimestamp: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Indicates when the option group was copied.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'OptionGroup' })

export type OptionGroup = z.infer<typeof OptionGroupSchema>

export const CopyOptionGroupResultSchema = z
  .object({ OptionGroup: OptionGroupSchema.exactOptional() })
  .meta({ ref: 'CopyOptionGroupResult' })

export type CopyOptionGroupResult = z.infer<typeof CopyOptionGroupResultSchema>

export const OptionGroupAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'OptionGroupAlreadyExistsFault' })

export type OptionGroupAlreadyExistsFault = z.infer<typeof OptionGroupAlreadyExistsFaultSchema>

export const OptionGroupNotFoundFaultSchema = z.any().meta({ ref: 'OptionGroupNotFoundFault' })

export type OptionGroupNotFoundFault = z.infer<typeof OptionGroupNotFoundFaultSchema>

export const OptionGroupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'OptionGroupQuotaExceededFault' })

export type OptionGroupQuotaExceededFault = z.infer<typeof OptionGroupQuotaExceededFaultSchema>

export const BlueGreenDeploymentIdentifierSchema = z
  .string()
  .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(255)
  .meta({ ref: 'BlueGreenDeploymentIdentifier' })

export type BlueGreenDeploymentIdentifier = z.infer<typeof BlueGreenDeploymentIdentifierSchema>

export const BlueGreenDeploymentNameSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
  .min(1)
  .max(60)
  .meta({ ref: 'BlueGreenDeploymentName' })

export type BlueGreenDeploymentName = z.infer<typeof BlueGreenDeploymentNameSchema>

export const DatabaseArnSchema = z
  .string()
  .regex(/^arn:[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'DatabaseArn' })

export type DatabaseArn = z.infer<typeof DatabaseArnSchema>

export const SwitchoverDetailStatusSchema = z.string().meta({ ref: 'SwitchoverDetailStatus' })

export type SwitchoverDetailStatus = z.infer<typeof SwitchoverDetailStatusSchema>

export const SwitchoverDetailSchema = z
  .object({
    SourceMember: z
      .intersection(
        DatabaseArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of a resource in the blue environment.',
          }),
      )
      .exactOptional(),
    TargetMember: z
      .intersection(
        DatabaseArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of a resource in the green environment.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SwitchoverDetailStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The switchover status of a resource in a blue/green deployment.</p> <p>Values:</p> <ul> <li> <p> <code>PROVISIONING</code> - The resource is being prepared to switch over.</p> </li> <li> <p> <code>AVAILABLE</code> - The resource is ready to switch over.</p> </li> <li> <p> <code>SWITCHOVER_IN_PROGRESS</code> - The resource is being switched over.</p> </li> <li> <p> <code>SWITCHOVER_COMPLETED</code> - The resource has been switched over.</p> </li> <li> <p> <code>SWITCHOVER_FAILED</code> - The resource attempted to switch over but failed.</p> </li> <li> <p> <code>MISSING_SOURCE</code> - The source resource has been deleted.</p> </li> <li> <p> <code>MISSING_TARGET</code> - The target resource has been deleted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'SwitchoverDetail' })

export type SwitchoverDetail = z.infer<typeof SwitchoverDetailSchema>

export const SwitchoverDetailListSchema = z
  .array(SwitchoverDetailSchema)
  .meta({ ref: 'SwitchoverDetailList' })

export type SwitchoverDetailList = z.infer<typeof SwitchoverDetailListSchema>

export const BlueGreenDeploymentTaskNameSchema = z
  .string()
  .meta({ ref: 'BlueGreenDeploymentTaskName' })

export type BlueGreenDeploymentTaskName = z.infer<typeof BlueGreenDeploymentTaskNameSchema>

export const BlueGreenDeploymentTaskStatusSchema = z
  .string()
  .meta({ ref: 'BlueGreenDeploymentTaskStatus' })

export type BlueGreenDeploymentTaskStatus = z.infer<typeof BlueGreenDeploymentTaskStatusSchema>

export const BlueGreenDeploymentTaskSchema = z
  .object({
    Name: z
      .intersection(
        BlueGreenDeploymentTaskNameSchema,
        z.any().meta({ description: 'The name of the blue/green deployment task.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BlueGreenDeploymentTaskStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the blue/green deployment task.</p> <p>Valid Values:</p> <ul> <li> <p> <code>PENDING</code> - The resource is being prepared for deployment.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The resource is being deployed.</p> </li> <li> <p> <code>COMPLETED</code> - The resource has been deployed.</p> </li> <li> <p> <code>FAILED</code> - Deployment of the resource failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Details about a task for a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'BlueGreenDeploymentTask' })

export type BlueGreenDeploymentTask = z.infer<typeof BlueGreenDeploymentTaskSchema>

export const BlueGreenDeploymentTaskListSchema = z
  .array(BlueGreenDeploymentTaskSchema)
  .meta({ ref: 'BlueGreenDeploymentTaskList' })

export type BlueGreenDeploymentTaskList = z.infer<typeof BlueGreenDeploymentTaskListSchema>

export const BlueGreenDeploymentStatusSchema = z.string().meta({ ref: 'BlueGreenDeploymentStatus' })

export type BlueGreenDeploymentStatus = z.infer<typeof BlueGreenDeploymentStatusSchema>

export const BlueGreenDeploymentStatusDetailsSchema = z
  .string()
  .meta({ ref: 'BlueGreenDeploymentStatusDetails' })

export type BlueGreenDeploymentStatusDetails = z.infer<
  typeof BlueGreenDeploymentStatusDetailsSchema
>

export const BlueGreenDeploymentSchema = z
  .object({
    BlueGreenDeploymentIdentifier: z
      .intersection(
        BlueGreenDeploymentIdentifierSchema,
        z.any().meta({ description: 'The unique identifier of the blue/green deployment.' }),
      )
      .exactOptional(),
    BlueGreenDeploymentName: z
      .intersection(
        BlueGreenDeploymentNameSchema,
        z.any().meta({ description: 'The user-supplied name of the blue/green deployment.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        DatabaseArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source database for the blue/green deployment.</p> <p>Before switchover, the source database is the production database in the blue environment.</p>',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        DatabaseArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target database for the blue/green deployment.</p> <p>Before switchover, the target database is the clone database in the green environment.</p>',
          }),
      )
      .exactOptional(),
    SwitchoverDetails: z
      .intersection(
        SwitchoverDetailListSchema,
        z
          .any()
          .meta({
            description:
              'The details about each source and target resource in the blue/green deployment.',
          }),
      )
      .exactOptional(),
    Tasks: z
      .intersection(
        BlueGreenDeploymentTaskListSchema,
        z
          .any()
          .meta({
            description:
              'Either tasks to be performed or tasks that have been completed on the target database before switchover.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BlueGreenDeploymentStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the blue/green deployment.</p> <p>Valid Values:</p> <ul> <li> <p> <code>PROVISIONING</code> - Resources are being created in the green environment.</p> </li> <li> <p> <code>AVAILABLE</code> - Resources are available in the green environment.</p> </li> <li> <p> <code>SWITCHOVER_IN_PROGRESS</code> - The deployment is being switched from the blue environment to the green environment.</p> </li> <li> <p> <code>SWITCHOVER_COMPLETED</code> - Switchover from the blue environment to the green environment is complete.</p> </li> <li> <p> <code>INVALID_CONFIGURATION</code> - Resources in the green environment are invalid, so switchover isn't possible.</p> </li> <li> <p> <code>SWITCHOVER_FAILED</code> - Switchover was attempted but failed.</p> </li> <li> <p> <code>DELETING</code> - The blue/green deployment is being deleted.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StatusDetails: z
      .intersection(
        BlueGreenDeploymentStatusDetailsSchema,
        z
          .any()
          .meta({
            description: 'Additional information about the status of the blue/green deployment.',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the blue/green deployment was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    DeleteTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the blue/green deployment was deleted, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'BlueGreenDeployment' })

export type BlueGreenDeployment = z.infer<typeof BlueGreenDeploymentSchema>

export const CreateBlueGreenDeploymentResponseSchema = z
  .object({ BlueGreenDeployment: BlueGreenDeploymentSchema.exactOptional() })
  .meta({ ref: 'CreateBlueGreenDeploymentResponse' })

export type CreateBlueGreenDeploymentResponse = z.infer<
  typeof CreateBlueGreenDeploymentResponseSchema
>

export const SourceDatabaseNotSupportedFaultSchema = z
  .any()
  .meta({ ref: 'SourceDatabaseNotSupportedFault' })

export type SourceDatabaseNotSupportedFault = z.infer<typeof SourceDatabaseNotSupportedFaultSchema>

export const SourceClusterNotSupportedFaultSchema = z
  .any()
  .meta({ ref: 'SourceClusterNotSupportedFault' })

export type SourceClusterNotSupportedFault = z.infer<typeof SourceClusterNotSupportedFaultSchema>

export const BlueGreenDeploymentAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'BlueGreenDeploymentAlreadyExistsFault' })

export type BlueGreenDeploymentAlreadyExistsFault = z.infer<
  typeof BlueGreenDeploymentAlreadyExistsFaultSchema
>

export const DBClusterParameterGroupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterParameterGroupNotFoundFault' })

export type DBClusterParameterGroupNotFoundFault = z.infer<
  typeof DBClusterParameterGroupNotFoundFaultSchema
>

export const InstanceQuotaExceededFaultSchema = z.any().meta({ ref: 'InstanceQuotaExceededFault' })

export type InstanceQuotaExceededFault = z.infer<typeof InstanceQuotaExceededFaultSchema>

export const DBClusterQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterQuotaExceededFault' })

export type DBClusterQuotaExceededFault = z.infer<typeof DBClusterQuotaExceededFaultSchema>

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
  .meta({
    description:
      'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  })
  .meta({ ref: 'CharacterSet' })

export type CharacterSet = z.infer<typeof CharacterSetSchema>

export const CustomDBEngineVersionAMISchema = z
  .object({
    ImageId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A value that indicates the ID of the AMI.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates the status of a custom engine version (CEV).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A value that indicates the AMI information.' })
  .meta({ ref: 'CustomDBEngineVersionAMI' })

export type CustomDBEngineVersionAMI = z.infer<typeof CustomDBEngineVersionAMISchema>

export const SupportedCharacterSetsListSchema = z
  .array(z.intersection(CharacterSetSchema, z.any()))
  .meta({ ref: 'SupportedCharacterSetsList' })

export type SupportedCharacterSetsList = z.infer<typeof SupportedCharacterSetsListSchema>

export const EngineModeListSchema = z.array(StringSchema).meta({ ref: 'EngineModeList' })

export type EngineModeList = z.infer<typeof EngineModeListSchema>

export const BooleanOptionalSchema = z.boolean().meta({ ref: 'BooleanOptional' })

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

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
              'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to true.',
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
              'A value that indicates whether upgrading to the target version requires upgrading the major version of the database engine.',
          }),
      )
      .exactOptional(),
    SupportedEngineModes: z
      .intersection(
        EngineModeListSchema,
        z
          .any()
          .meta({
            description: 'A list of the supported DB engine modes for the target engine version.',
          }),
      )
      .exactOptional(),
    SupportsParallelQuery: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Aurora parallel query with the target engine version.',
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
              'A value that indicates whether you can use Aurora global databases with the target engine version.',
          }),
      )
      .exactOptional(),
    SupportsBabelfish: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Babelfish for Aurora PostgreSQL with the target engine version.',
          }),
      )
      .exactOptional(),
    SupportsLocalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the target engine version supports forwarding write operations from reader DB instances to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The version of the database engine that a DB instance can be upgraded to.',
  })
  .meta({ ref: 'UpgradeTarget' })

export type UpgradeTarget = z.infer<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = z
  .array(z.intersection(UpgradeTargetSchema, z.any()))
  .meta({ ref: 'ValidUpgradeTargetList' })

export type ValidUpgradeTargetList = z.infer<typeof ValidUpgradeTargetListSchema>

export const TimezoneSchema = z
  .object({
    TimezoneName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the time zone.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A time zone associated with a <code>DBInstance</code> or a <code>DBSnapshot</code>. This data type is an element in the response to the <code>DescribeDBInstances</code>, the <code>DescribeDBSnapshots</code>, and the <code>DescribeDBEngineVersions</code> actions.',
  })
  .meta({ ref: 'Timezone' })

export type Timezone = z.infer<typeof TimezoneSchema>

export const SupportedTimezonesListSchema = z
  .array(z.intersection(TimezoneSchema, z.any()))
  .meta({ ref: 'SupportedTimezonesList' })

export type SupportedTimezonesList = z.infer<typeof SupportedTimezonesListSchema>

export const LogTypeListSchema = z.array(StringSchema).meta({ ref: 'LogTypeList' })

export type LogTypeList = z.infer<typeof LogTypeListSchema>

export const FeatureNameListSchema = z.array(StringSchema).meta({ ref: 'FeatureNameList' })

export type FeatureNameList = z.infer<typeof FeatureNameListSchema>

export const CustomDBEngineVersionManifestSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(51000)
  .meta({ ref: 'CustomDBEngineVersionManifest' })

export type CustomDBEngineVersionManifest = z.infer<typeof CustomDBEngineVersionManifestSchema>

export const CACertificateIdentifiersListSchema = z
  .array(StringSchema)
  .meta({ ref: 'CACertificateIdentifiersList' })

export type CACertificateIdentifiersList = z.infer<typeof CACertificateIdentifiersListSchema>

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
        z
          .any()
          .meta({
            description:
              "The default character set for new instances of this engine version, if the <code>CharacterSetName</code> parameter of the CreateDBInstance API isn't specified.",
          }),
      )
      .exactOptional(),
    Image: z
      .intersection(CustomDBEngineVersionAMISchema, z.any().meta({ description: 'The EC2 image' }))
      .exactOptional(),
    DBEngineMediaType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the source media provider of the AMI based on the usage operation. Applicable for RDS Custom for SQL Server.',
          }),
      )
      .exactOptional(),
    SupportedCharacterSets: z
      .intersection(
        SupportedCharacterSetsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the character sets supported by this engine for the <code>CharacterSetName</code> parameter of the <code>CreateDBInstance</code> operation.',
          }),
      )
      .exactOptional(),
    SupportedNcharCharacterSets: z
      .intersection(
        SupportedCharacterSetsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the character sets supported by the Oracle DB engine for the <code>NcharCharacterSetName</code> parameter of the <code>CreateDBInstance</code> operation.',
          }),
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
    SupportedEngineModes: z
      .intersection(
        EngineModeListSchema,
        z.any().meta({ description: 'A list of the supported DB engine modes.' }),
      )
      .exactOptional(),
    SupportedFeatureNames: z
      .intersection(
        FeatureNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of features supported by the DB engine.</p> <p>The supported features vary by DB engine and DB engine version.</p> <p>To determine the supported features for a specific DB engine and DB engine version using the CLI, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine &lt;engine_name&gt; --engine-version &lt;engine_version&gt;</code> </p> <p>For example, to determine the supported features for RDS for PostgreSQL version 13.3 using the CLI, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --engine-version 13.3</code> </p> <p>The supported features are listed under <code>SupportedFeatureNames</code> in the output.</p>',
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
              'The status of the DB engine version, either <code>available</code> or <code>deprecated</code>.',
          }),
      )
      .exactOptional(),
    SupportsParallelQuery: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether you can use Aurora parallel query with a specific DB engine version.',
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
    MajorEngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The major engine version of the CEV.' }),
      )
      .exactOptional(),
    DatabaseInstallationFilesS3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket that contains your database installation files.',
          }),
      )
      .exactOptional(),
    DatabaseInstallationFilesS3Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 directory that contains the database installation files. If not specified, then no prefix is assumed.',
          }),
      )
      .exactOptional(),
    DBEngineVersionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the custom engine version.' }),
      )
      .exactOptional(),
    KMSKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services KMS key identifier for an encrypted CEV. This parameter is required for RDS Custom, but optional for Amazon RDS.',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The creation time of the DB engine version.' }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
    SupportsBabelfish: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the engine version supports Babelfish for Aurora PostgreSQL.',
          }),
      )
      .exactOptional(),
    CustomDBEngineVersionManifest: z
      .intersection(
        CustomDBEngineVersionManifestSchema,
        z
          .any()
          .meta({
            description:
              'JSON string that lists the installation files and parameters that RDS Custom uses to create a custom engine version (CEV). RDS Custom applies the patches in the order in which they\'re listed in the manifest. You can set the Oracle home, Oracle base, and UNIX/Linux user and group using the installation parameters. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.preparing.html#custom-cev.preparing.manifest.fields">JSON fields in the CEV manifest</a> in the <i>Amazon RDS User Guide</i>. ',
          }),
      )
      .exactOptional(),
    SupportsCertificateRotationWithoutRestart: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the engine version supports rotating the server certificate without rebooting the DB instance.',
          }),
      )
      .exactOptional(),
    SupportedCACertificateIdentifiers: z
      .intersection(
        CACertificateIdentifiersListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the supported CA certificate identifiers.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SupportsLocalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB engine version supports forwarding write operations from reader DB instances to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  })
  .meta({ ref: 'DBEngineVersion' })

export type DBEngineVersion = z.infer<typeof DBEngineVersionSchema>

export const CustomDBEngineVersionAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'CustomDBEngineVersionAlreadyExistsFault' })

export type CustomDBEngineVersionAlreadyExistsFault = z.infer<
  typeof CustomDBEngineVersionAlreadyExistsFaultSchema
>

export const CustomDBEngineVersionQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'CustomDBEngineVersionQuotaExceededFault' })

export type CustomDBEngineVersionQuotaExceededFault = z.infer<
  typeof CustomDBEngineVersionQuotaExceededFaultSchema
>

export const Ec2ImagePropertiesNotSupportedFaultSchema = z
  .any()
  .meta({ ref: 'Ec2ImagePropertiesNotSupportedFault' })

export type Ec2ImagePropertiesNotSupportedFault = z.infer<
  typeof Ec2ImagePropertiesNotSupportedFaultSchema
>

export const CreateCustomDBEngineVersionFaultSchema = z
  .any()
  .meta({ ref: 'CreateCustomDBEngineVersionFault' })

export type CreateCustomDBEngineVersionFault = z.infer<
  typeof CreateCustomDBEngineVersionFaultSchema
>

export const DBClusterOptionGroupStatusSchema = z
  .object({
    DBClusterOptionGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the DB cluster option group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the status of the DB cluster option group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains status information for a DB cluster option group.' })
  .meta({ ref: 'DBClusterOptionGroupStatus' })

export type DBClusterOptionGroupStatus = z.infer<typeof DBClusterOptionGroupStatusSchema>

export const DBClusterOptionGroupMembershipsSchema = z
  .array(z.intersection(DBClusterOptionGroupStatusSchema, z.any()))
  .meta({ ref: 'DBClusterOptionGroupMemberships' })

export type DBClusterOptionGroupMemberships = z.infer<typeof DBClusterOptionGroupMembershipsSchema>

export const ReadReplicaIdentifierListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'ReadReplicaIdentifierList' })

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
              'A value that specifies the order in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an instance that is part of a DB cluster.' })
  .meta({ ref: 'DBClusterMember' })

export type DBClusterMember = z.infer<typeof DBClusterMemberSchema>

export const DBClusterMemberListSchema = z
  .array(z.intersection(DBClusterMemberSchema, z.any()))
  .meta({ ref: 'DBClusterMemberList' })

export type DBClusterMemberList = z.infer<typeof DBClusterMemberListSchema>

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
              '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon Web Services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon Web Services on your behalf.</p> </li> </ul>',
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
              'The name of the feature associated with the Amazon Web Services Identity and Access Management (IAM) role. For information about supported feature names, see <a>DBEngineVersion</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB cluster.',
  })
  .meta({ ref: 'DBClusterRole' })

export type DBClusterRole = z.infer<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = z
  .array(z.intersection(DBClusterRoleSchema, z.any()))
  .meta({ ref: 'DBClusterRoles' })

export type DBClusterRoles = z.infer<typeof DBClusterRolesSchema>

export const LongOptionalSchema = z.int().meta({ ref: 'LongOptional' })

export type LongOptional = z.infer<typeof LongOptionalSchema>

export const ScalingConfigurationInfoSchema = z
  .object({
    MinCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.',
          }),
      )
      .exactOptional(),
    AutoPause: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether automatic pause is allowed for the Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>When the value is set to false for an Aurora Serverless v1 DB cluster, the DB cluster automatically resumes.</p>',
          }),
      )
      .exactOptional(),
    SecondsUntilAutoPause: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "The remaining amount of time, in seconds, before the Aurora DB cluster in <code>serverless</code> mode is paused. A DB cluster can be paused only when it's idle (it has no connections).",
          }),
      )
      .exactOptional(),
    TimeoutAction: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action that occurs when Aurora times out while attempting to change the capacity of an Aurora Serverless v1 cluster. The value is either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code>, the default, sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code> ignores the capacity change if a scaling point isn't found in the timeout period.</p>",
          }),
      )
      .exactOptional(),
    SecondsBeforeTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds before scaling times out. What happens when an attempted scaling action times out is determined by the <code>TimeoutAction</code> setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The scaling configuration for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'ScalingConfigurationInfo' })

export type ScalingConfigurationInfo = z.infer<typeof ScalingConfigurationInfoSchema>

export const ActivityStreamModeSchema = z
  .enum(['sync', 'async'])
  .meta({ ref: 'ActivityStreamMode' })

export type ActivityStreamMode = z.infer<typeof ActivityStreamModeSchema>

export const ActivityStreamStatusSchema = z
  .enum(['stopped', 'starting', 'started', 'stopping'])
  .meta({ ref: 'ActivityStreamStatus' })

export type ActivityStreamStatus = z.infer<typeof ActivityStreamStatusSchema>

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
              'The status of the Active Directory Domain membership for the DB instance or cluster. Values include <code>joined</code>, <code>pending-join</code>, <code>failed</code>, and so on.',
          }),
      )
      .exactOptional(),
    FQDN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The fully qualified domain name (FQDN) of the Active Directory Domain.',
          }),
      )
      .exactOptional(),
    IAMRoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IAM role used when making API calls to the Directory Service.',
          }),
      )
      .exactOptional(),
    OU: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Active Directory organizational unit for the DB instance or cluster.',
          }),
      )
      .exactOptional(),
    AuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ARN for the Secrets Manager secret with the credentials for the user that's a member of the domain.",
          }),
      )
      .exactOptional(),
    DnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The IPv4 DNS IP addresses of the primary and secondary Active Directory domain controllers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Active Directory Domain membership record associated with the DB instance or cluster.',
  })
  .meta({ ref: 'DomainMembership' })

export type DomainMembership = z.infer<typeof DomainMembershipSchema>

export const DomainMembershipListSchema = z
  .array(z.intersection(DomainMembershipSchema, z.any()))
  .meta({ ref: 'DomainMembershipList' })

export type DomainMembershipList = z.infer<typeof DomainMembershipListSchema>

export const WriteForwardingStatusSchema = z
  .enum(['enabled', 'disabled', 'enabling', 'disabling', 'unknown'])
  .meta({ ref: 'WriteForwardingStatus' })

export type WriteForwardingStatus = z.infer<typeof WriteForwardingStatusSchema>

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
  .meta({ ref: 'PendingCloudwatchLogsExports' })

export type PendingCloudwatchLogsExports = z.infer<typeof PendingCloudwatchLogsExportsSchema>

export const ClusterPendingModifiedValuesSchema = z
  .object({
    PendingCloudwatchLogsExports: PendingCloudwatchLogsExportsSchema.exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DBClusterIdentifier value for the DB cluster.' }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master credentials for the DB cluster.' }),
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
              "The allocated storage size in gibibytes (GiB) for all database engines except Amazon Aurora. For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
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
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The storage type for the DB cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  })
  .meta({ ref: 'ClusterPendingModifiedValues' })

export type ClusterPendingModifiedValues = z.infer<typeof ClusterPendingModifiedValuesSchema>

export const DoubleOptionalSchema = z.number().meta({ ref: 'DoubleOptional' })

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
              'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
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
              'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The scaling configuration for an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'ServerlessV2ScalingConfigurationInfo' })

export type ServerlessV2ScalingConfigurationInfo = z.infer<
  typeof ServerlessV2ScalingConfigurationInfoSchema
>

export const MasterUserSecretSchema = z
  .object({
    SecretArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the secret.' }),
      )
      .exactOptional(),
    SecretStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the secret.</p> <p>The possible status values include the following:</p> <ul> <li> <p> <code>creating</code> - The secret is being created.</p> </li> <li> <p> <code>active</code> - The secret is available for normal use and rotation.</p> </li> <li> <p> <code>rotating</code> - The secret is being rotated.</p> </li> <li> <p> <code>impaired</code> - The secret can be used to access database credentials, but it can't be rotated. A secret might have this status if, for example, permissions are changed so that RDS can no longer access either the secret or the KMS key for the secret.</p> <p>When a secret has this status, you can correct the condition that caused the status. Alternatively, modify the DB instance to turn off automatic management of database credentials, and then modify the DB instance again to turn on automatic management of database credentials.</p> </li> </ul>",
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
              'The Amazon Web Services KMS key identifier that is used to encrypt the secret.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p>',
  })
  .meta({ ref: 'MasterUserSecret' })

export type MasterUserSecret = z.infer<typeof MasterUserSecretSchema>

export const LocalWriteForwardingStatusSchema = z
  .enum(['enabled', 'disabled', 'enabling', 'disabling', 'requested'])
  .meta({ ref: 'LocalWriteForwardingStatus' })

export type LocalWriteForwardingStatus = z.infer<typeof LocalWriteForwardingStatusSchema>

export const DBClusterSchema = z
  .object({
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "For all database engines except Amazon Aurora, <code>AllocatedStorage</code> specifies the allocated storage size in gibibytes (GiB). For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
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
              'The list of Availability Zones (AZs) where instances in the DB cluster can be created.',
          }),
      )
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
    CharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If present, specifies the name of the character set that this cluster is associated with.',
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
              'The name of the initial database that was specified for the DB cluster when it was created, if one was provided. This same name is returned for the life of the DB cluster.',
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
              'The user-supplied identifier for the DB cluster. This identifier is the unique key that identifies a DB cluster.',
          }),
      )
      .exactOptional(),
    DBClusterParameterGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the DB cluster parameter group for the DB cluster.' }),
      )
      .exactOptional(),
    DBSubnetGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current state of this DB cluster.' }),
      )
      .exactOptional(),
    AutomaticRestartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The time when a stopped DB cluster is restarted automatically.' }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The progress of the operation as a percentage.' }),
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
            description: 'The connection endpoint for the primary instance of the DB cluster.',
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
              '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Aurora Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Aurora distributes the connection requests among the Aurora Replicas in the DB cluster. This functionality can help balance your read workload across multiple Aurora Replicas in your DB cluster.</p> <p>If a failover occurs, and the Aurora Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Aurora Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
          }),
      )
      .exactOptional(),
    CustomEndpoints: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The custom endpoints associated with the DB cluster.' }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the DB cluster has instances in multiple Availability Zones.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database engine used for this DB cluster.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the database engine.' }),
      )
      .exactOptional(),
    LatestRestorableTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The latest time to which a database can be restored with point-in-time restore.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port that the database engine is listening on.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master username for the DB cluster.' }),
      )
      .exactOptional(),
    DBClusterOptionGroupMemberships: z
      .intersection(
        DBClusterOptionGroupMembershipsSchema,
        z.any().meta({ description: 'The list of option group memberships for this DB cluster.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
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
              'The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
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
              'The identifier of the source DB cluster if this DB cluster is a read replica.',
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
              'Contains one or more identifiers of the read replicas associated with this DB cluster.',
          }),
      )
      .exactOptional(),
    DBClusterMembers: z
      .intersection(
        DBClusterMemberListSchema,
        z.any().meta({ description: 'The list of DB instances that make up the DB cluster.' }),
      )
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({ description: 'The list of VPC security groups that the DB cluster belongs to.' }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID that Amazon Route 53 assigns when you create a hosted zone.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the DB cluster is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>StorageEncrypted</code> is enabled, the Amazon Web Services KMS key identifier for the encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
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
              'The Amazon Web Services Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon Web Services CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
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
              'A list of the Amazon Web Services Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon Web Services on your behalf.',
          }),
      )
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          }),
      )
      .exactOptional(),
    CloneGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the clone group with which the DB cluster is associated.',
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
              'The time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    EarliestBacktrackTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The earliest time to which a DB cluster can be backtracked.' }),
      )
      .exactOptional(),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The target backtrack window, in seconds. If this value is set to <code>0</code>, backtracking is disabled for the DB cluster. Otherwise, backtracking is enabled.',
          }),
      )
      .exactOptional(),
    BacktrackConsumedChangeRecords: z
      .intersection(
        LongOptionalSchema,
        z.any().meta({ description: 'The number of change records stored for Backtrack.' }),
      )
      .exactOptional(),
    EnabledCloudwatchLogsExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of log types that this DB cluster is configured to export to CloudWatch Logs.</p> <p>Log types vary by DB engine. For information about the log types for each DB engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html">Amazon RDS Database Log Files</a> in the <i>Amazon Aurora User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    Capacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current capacity of an Aurora Serverless v1 DB cluster. The capacity is <code>0</code> (zero) when the cluster is paused.</p> <p>For more information about Aurora Serverless v1, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p>',
          }),
      )
      .exactOptional(),
    ScalingConfigurationInfo: ScalingConfigurationInfoSchema.exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "Indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
          }),
      )
      .exactOptional(),
    HttpEndpointEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the HTTP endpoint for an Aurora Serverless v1 DB cluster is enabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ActivityStreamMode: z
      .intersection(
        ActivityStreamModeSchema,
        z
          .any()
          .meta({
            description:
              'The mode of the database activity stream. Database events such as a change or access generate an activity stream event. The database session can handle these events either synchronously or asynchronously.',
          }),
      )
      .exactOptional(),
    ActivityStreamStatus: z
      .intersection(
        ActivityStreamStatusSchema,
        z.any().meta({ description: 'The status of the database activity stream.' }),
      )
      .exactOptional(),
    ActivityStreamKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    ActivityStreamKinesisStreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Kinesis data stream used for the database activity stream.',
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
              'Indicates whether tags are copied from the DB cluster to snapshots of the DB cluster.',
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
              'Indicates whether the DB cluster is a clone of a DB cluster owned by a different Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    DomainMemberships: z
      .intersection(
        DomainMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'The Active Directory Domain membership records associated with the DB cluster.',
          }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
    GlobalWriteForwardingStatus: z
      .intersection(
        WriteForwardingStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of write forwarding for a secondary cluster in an Aurora global database.',
          }),
      )
      .exactOptional(),
    GlobalWriteForwardingRequested: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether write forwarding is enabled for a secondary cluster in an Aurora global database. Because write forwarding takes time to enable, check the value of <code>GlobalWriteForwardingStatus</code> to confirm that the request has completed before using the write forwarding feature for this cluster.',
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
              'Information about pending changes to the DB cluster. This information is returned only when there are pending changes. Specific changes are identified by subelements.',
          }),
      )
      .exactOptional(),
    DBClusterInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the compute and memory capacity class of the DB instance.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The storage type associated with the DB cluster.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Provisioned IOPS (I/O operations per second) value.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBCluster</a>.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>",
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether minor version patches are applied automatically.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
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
              '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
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
              '<p>The ARN for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          }),
      )
      .exactOptional(),
    PerformanceInsightsEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether Performance Insights is enabled for the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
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
              '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days to retain Performance Insights data.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p>',
          }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationInfoSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>This setting is only for Aurora DB clusters.</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    DBSystemId: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    MasterUserSecret: z
      .intersection(
        MasterUserSecretSchema,
        z
          .any()
          .meta({
            description:
              '<p>The secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    IOOptimizedNextAllowedModificationTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The next time you can modify the DB cluster to use the <code>aurora-iopt1</code> storage type.</p> <p>This setting is only for Aurora DB clusters.</p>',
          }),
      )
      .exactOptional(),
    LocalWriteForwardingStatus: z
      .intersection(
        LocalWriteForwardingStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an Aurora DB cluster has in-cluster write forwarding enabled, not enabled, requested, or is in the process of enabling it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon Aurora DB cluster or Multi-AZ DB cluster.</p> <p>For an Amazon Aurora DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>PromoteReadReplicaDBCluster</code>, <code>RestoreDBClusterFromS3</code>, <code>RestoreDBClusterFromSnapshot</code>, <code>RestoreDBClusterToPointInTime</code>, <code>StartDBCluster</code>, and <code>StopDBCluster</code>.</p> <p>For a Multi-AZ DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>RebootDBCluster</code>, <code>RestoreDBClusterFromSnapshot</code>, and <code>RestoreDBClusterToPointInTime</code>.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ deployments with two readable standby DB instances</a> in the <i>Amazon RDS User Guide.</i> </p>',
  })
  .meta({ ref: 'DBCluster' })

export type DBCluster = z.infer<typeof DBClusterSchema>

export const CreateDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'CreateDBClusterResult' })

export type CreateDBClusterResult = z.infer<typeof CreateDBClusterResultSchema>

export const DBClusterAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterAlreadyExistsFault' })

export type DBClusterAlreadyExistsFault = z.infer<typeof DBClusterAlreadyExistsFaultSchema>

export const InsufficientStorageClusterCapacityFaultSchema = z
  .any()
  .meta({ ref: 'InsufficientStorageClusterCapacityFault' })

export type InsufficientStorageClusterCapacityFault = z.infer<
  typeof InsufficientStorageClusterCapacityFaultSchema
>

export const StorageQuotaExceededFaultSchema = z.any().meta({ ref: 'StorageQuotaExceededFault' })

export type StorageQuotaExceededFault = z.infer<typeof StorageQuotaExceededFaultSchema>

export const DBSubnetGroupNotFoundFaultSchema = z.any().meta({ ref: 'DBSubnetGroupNotFoundFault' })

export type DBSubnetGroupNotFoundFault = z.infer<typeof DBSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidVPCNetworkStateFault' })

export type InvalidVPCNetworkStateFault = z.infer<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidDBSubnetGroupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBSubnetGroupStateFault' })

export type InvalidDBSubnetGroupStateFault = z.infer<typeof InvalidDBSubnetGroupStateFaultSchema>

export const InvalidSubnetSchema = z.any().meta({ ref: 'InvalidSubnet' })

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = z
  .any()
  .meta({ ref: 'DBSubnetGroupDoesNotCoverEnoughAZs' })

export type DBSubnetGroupDoesNotCoverEnoughAZs = z.infer<
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const GlobalClusterNotFoundFaultSchema = z.any().meta({ ref: 'GlobalClusterNotFoundFault' })

export type GlobalClusterNotFoundFault = z.infer<typeof GlobalClusterNotFoundFaultSchema>

export const InvalidGlobalClusterStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidGlobalClusterStateFault' })

export type InvalidGlobalClusterStateFault = z.infer<typeof InvalidGlobalClusterStateFaultSchema>

export const DomainNotFoundFaultSchema = z.any().meta({ ref: 'DomainNotFoundFault' })

export type DomainNotFoundFault = z.infer<typeof DomainNotFoundFaultSchema>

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
              "The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that can't be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.",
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
      '<p>This data type represents the information you need to connect to an Amazon Aurora DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  })
  .meta({ ref: 'DBClusterEndpoint' })

export type DBClusterEndpoint = z.infer<typeof DBClusterEndpointSchema>

export const DBClusterEndpointQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterEndpointQuotaExceededFault' })

export type DBClusterEndpointQuotaExceededFault = z.infer<
  typeof DBClusterEndpointQuotaExceededFaultSchema
>

export const DBClusterEndpointAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterEndpointAlreadyExistsFault' })

export type DBClusterEndpointAlreadyExistsFault = z.infer<
  typeof DBClusterEndpointAlreadyExistsFaultSchema
>

export const CreateDBClusterParameterGroupResultSchema = z
  .object({ DBClusterParameterGroup: DBClusterParameterGroupSchema.exactOptional() })
  .meta({ ref: 'CreateDBClusterParameterGroupResult' })

export type CreateDBClusterParameterGroupResult = z.infer<
  typeof CreateDBClusterParameterGroupResultSchema
>

export const CreateDBClusterSnapshotResultSchema = z
  .object({ DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional() })
  .meta({ ref: 'CreateDBClusterSnapshotResult' })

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
      '<p>This data type represents the information you need to connect to an Amazon RDS DB instance. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> </ul> <p>For the data structure that represents Amazon Aurora DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  })
  .meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const DBParameterGroupStatusSchema = z
  .object({
    DBParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB parameter group.' }),
      )
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of parameter updates.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>CreateDBInstanceReadReplica</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> </ul>',
  })
  .meta({ ref: 'DBParameterGroupStatus' })

export type DBParameterGroupStatus = z.infer<typeof DBParameterGroupStatusSchema>

export const DBParameterGroupStatusListSchema = z
  .array(z.intersection(DBParameterGroupStatusSchema, z.any()))
  .meta({ ref: 'DBParameterGroupStatusList' })

export type DBParameterGroupStatusList = z.infer<typeof DBParameterGroupStatusListSchema>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains Availability Zone information.</p> <p>This data type is used as an element in the <code>OrderableDBInstanceOption</code> data type.</p>',
  })
  .meta({ ref: 'AvailabilityZone' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const OutpostSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Outpost.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A data type that represents an Outpost.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
  })
  .meta({ ref: 'Outpost' })

export type Outpost = z.infer<typeof OutpostSchema>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the subnet.' }))
      .exactOptional(),
    SubnetAvailabilityZone: AvailabilityZoneSchema.exactOptional(),
    SubnetOutpost: z
      .intersection(
        OutpostSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the subnet is associated with an Outpost, this value specifies the Outpost.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    SubnetStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the subnet.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element for the <code>DescribeDBSubnetGroups</code> operation.',
  })
  .meta({ ref: 'Subnet' })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z
  .array(z.intersection(SubnetSchema, z.any()))
  .meta({ ref: 'SubnetList' })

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
        z.any().meta({ description: 'Contains a list of <code>Subnet</code> elements.' }),
      )
      .exactOptional(),
    DBSubnetGroupArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB subnet group.' }),
      )
      .exactOptional(),
    SupportedNetworkTypes: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB subnet group.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon RDS DB subnet group.</p> <p>This data type is used as a response element in the <code>DescribeDBSubnetGroups</code> action.</p>',
  })
  .meta({ ref: 'DBSubnetGroup' })

export type DBSubnetGroup = z.infer<typeof DBSubnetGroupSchema>

export const AutomationModeSchema = z.enum(['full', 'all-paused']).meta({ ref: 'AutomationMode' })

export type AutomationMode = z.infer<typeof AutomationModeSchema>

export const PendingModifiedValuesSchema = z
  .object({
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the compute and memory capacity class for the DB instance.',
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
              'The allocated storage size for the DB instance specified in gibibytes (GiB).',
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master credentials for the DB instance.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port for the DB instance.' }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The number of days for which automated backups are retained.' }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates that the Single-AZ DB instance will change to a Multi-AZ deployment.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The database engine version.' }))
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The license model for the DB instance.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The Provisioned IOPS value for the DB instance.' }),
      )
      .exactOptional(),
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database identifier for the DB instance.' }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The storage type of the DB instance.' }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the CA certificate for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DB subnet group for the DB instance.' }),
      )
      .exactOptional(),
    PendingCloudwatchLogsExports: PendingCloudwatchLogsExportsSchema.exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
          }),
      )
      .exactOptional(),
    IAMDatabaseAuthenticationEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          }),
      )
      .exactOptional(),
    AutomationMode: z
      .intersection(
        AutomationModeSchema,
        z
          .any()
          .meta({
            description:
              'The automation mode of the RDS Custom DB instance: <code>full</code> or <code>all-paused</code>. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all-paused</code>, the instance pauses automation for the duration set by <code>--resume-full-automation-mode-minutes</code>.',
          }),
      )
      .exactOptional(),
    ResumeFullAutomationModeTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation. The minimum value is 60 (default). The maximum value is 1,440.',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The storage throughput of the DB instance.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database engine of the DB instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>ModifyDBInstance</code> operation and contains changes that will be applied during the next maintenance window.',
  })
  .meta({ ref: 'PendingModifiedValues' })

export type PendingModifiedValues = z.infer<typeof PendingModifiedValuesSchema>

export const ReadReplicaDBInstanceIdentifierListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'ReadReplicaDBInstanceIdentifierList' })

export type ReadReplicaDBInstanceIdentifierList = z.infer<
  typeof ReadReplicaDBInstanceIdentifierListSchema
>

export const ReadReplicaDBClusterIdentifierListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'ReadReplicaDBClusterIdentifierList' })

export type ReadReplicaDBClusterIdentifierList = z.infer<
  typeof ReadReplicaDBClusterIdentifierListSchema
>

export const ReplicaModeSchema = z.enum(['open-read-only', 'mounted']).meta({ ref: 'ReplicaMode' })

export type ReplicaMode = z.infer<typeof ReplicaModeSchema>

export const OptionGroupMembershipSchema = z
  .object({
    OptionGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the option group that the instance belongs to.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The status of the DB instance's option group membership. Valid values are: <code>in-sync</code>, <code>pending-apply</code>, <code>pending-removal</code>, <code>pending-maintenance-apply</code>, <code>pending-maintenance-removal</code>, <code>applying</code>, <code>removing</code>, and <code>failed</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information on the option groups the DB instance is a member of.',
  })
  .meta({ ref: 'OptionGroupMembership' })

export type OptionGroupMembership = z.infer<typeof OptionGroupMembershipSchema>

export const OptionGroupMembershipListSchema = z
  .array(z.intersection(OptionGroupMembershipSchema, z.any()))
  .meta({ ref: 'OptionGroupMembershipList' })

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
              'Status of the DB instance. For a StatusType of read replica, the values can be replicating, replication stop point set, replication stop point reached, error, stopped, or terminated.',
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
              "Details of the error if there is an error for the instance. If the instance isn't in an error state, this value is blank.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a list of status information for a DB instance.' })
  .meta({ ref: 'DBInstanceStatusInfo' })

export type DBInstanceStatusInfo = z.infer<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = z
  .array(z.intersection(DBInstanceStatusInfoSchema, z.any()))
  .meta({ ref: 'DBInstanceStatusInfoList' })

export type DBInstanceStatusInfoList = z.infer<typeof DBInstanceStatusInfoListSchema>

export const DBInstanceRoleSchema = z
  .object({
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB instance.',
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
              'The name of the feature associated with the Amazon Web Services Identity and Access Management (IAM) role. For information about supported feature names, see <code>DBEngineVersion</code>.',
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
              '<p>Describes the state of association between the IAM role and the DB instance. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB instance and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB instance.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB instance, but the DB instance is unable to assume the IAM role in order to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB instance.',
  })
  .meta({ ref: 'DBInstanceRole' })

export type DBInstanceRole = z.infer<typeof DBInstanceRoleSchema>

export const DBInstanceRolesSchema = z
  .array(z.intersection(DBInstanceRoleSchema, z.any()))
  .meta({ ref: 'DBInstanceRoles' })

export type DBInstanceRoles = z.infer<typeof DBInstanceRolesSchema>

export const DBInstanceAutomatedBackupsReplicationSchema = z
  .object({
    DBInstanceAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the replicated automated backups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Automated backups of a DB instance replicated to another Amazon Web Services Region. They consist of system backups, transaction logs, and database instance properties.',
  })
  .meta({ ref: 'DBInstanceAutomatedBackupsReplication' })

export type DBInstanceAutomatedBackupsReplication = z.infer<
  typeof DBInstanceAutomatedBackupsReplicationSchema
>

export const DBInstanceAutomatedBackupsReplicationListSchema = z
  .array(z.intersection(DBInstanceAutomatedBackupsReplicationSchema, z.any()))
  .meta({ ref: 'DBInstanceAutomatedBackupsReplicationList' })

export type DBInstanceAutomatedBackupsReplicationList = z.infer<
  typeof DBInstanceAutomatedBackupsReplicationListSchema
>

export const ActivityStreamPolicyStatusSchema = z
  .enum(['locked', 'unlocked', 'locking-policy', 'unlocking-policy'])
  .meta({ ref: 'ActivityStreamPolicyStatus' })

export type ActivityStreamPolicyStatus = z.infer<typeof ActivityStreamPolicyStatusSchema>

export const CertificateDetailsSchema = z
  .object({
    CAIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The CA identifier of the CA certificate used for the DB instance's server certificate.",
          }),
      )
      .exactOptional(),
    ValidTill: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The expiration date of the DB instance’s server certificate.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Returns the details of the DB instance’s server certificate.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'CertificateDetails' })

export type CertificateDetails = z.infer<typeof CertificateDetailsSchema>

export const DBInstanceSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
          }),
      )
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the compute and memory capacity class of the DB instance.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database engine used for this DB instance.' }),
      )
      .exactOptional(),
    DBInstanceStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of this database.</p> <p>For information about DB instance statuses, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/accessing-monitoring.html#Overview.DBInstance.Status">Viewing DB instance status</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    AutomaticRestartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The time when a stopped DB instance is restarted automatically.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master username for the DB instance.' }),
      )
      .exactOptional(),
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the initial database name that you provided (if required) when you created the DB instance. This name is returned for the life of your DB instance. For an RDS for Oracle CDB instance, the name identifies the PDB rather than the CDB.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              '<p>The connection endpoint for the DB instance.</p> <note> <p>The endpoint might not be shown for instances with the status of <code>creating</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The amount of storage in gibibytes (GiB) allocated for the DB instance.',
          }),
      )
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the DB instance was created.' }),
      )
      .exactOptional(),
    PreferredBackupWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of days for which automatic DB snapshots are retained.',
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
              'A list of DB security group elements containing <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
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
              'The list of Amazon EC2 VPC security groups that the DB instance belongs to.',
          }),
      )
      .exactOptional(),
    DBParameterGroups: z
      .intersection(
        DBParameterGroupStatusListSchema,
        z
          .any()
          .meta({ description: 'The list of DB parameter groups applied to this DB instance.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Availability Zone where the DB instance is located.',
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
              'Information about the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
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
              'The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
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
              'Information about pending changes to the DB instance. This information is returned only when there are pending changes. Specific changes are identified by subelements.',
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
              'The latest time to which a database in this DB instance can be restored with point-in-time restore.',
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
              "Indicates whether the DB instance is a Multi-AZ deployment. This setting doesn't apply to RDS Custom DB instances.",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the database engine.' }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether minor version patches are applied automatically.',
          }),
      )
      .exactOptional(),
    ReadReplicaSourceDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the source DB instance if this DB instance is a read replica.',
          }),
      )
      .exactOptional(),
    ReadReplicaDBInstanceIdentifiers: z
      .intersection(
        ReadReplicaDBInstanceIdentifierListSchema,
        z
          .any()
          .meta({
            description: 'The identifiers of the read replicas associated with this DB instance.',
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
              "<p>The identifiers of Aurora DB clusters to which the RDS DB instance is replicated as a read replica. For example, when you create an Aurora read replica of an RDS for MySQL DB instance, the Aurora MySQL DB cluster for the Aurora read replica is shown. This output doesn't contain information about cross-Region Aurora read replicas.</p> <note> <p>Currently, each RDS DB instance can have only one Aurora read replica.</p> </note>",
          }),
      )
      .exactOptional(),
    ReplicaMode: z
      .intersection(
        ReplicaModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The open mode of an Oracle read replica. The default is <code>open-read-only</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <note> <p>This attribute is only supported in RDS for Oracle.</p> </note>',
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
              "The license model information for this DB instance. This setting doesn't apply to RDS Custom DB instances.",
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
              'The Provisioned IOPS (I/O operations per second) value for the DB instance.',
          }),
      )
      .exactOptional(),
    OptionGroupMemberships: z
      .intersection(
        OptionGroupMembershipListSchema,
        z.any().meta({ description: 'The list of option group memberships for this DB instance.' }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If present, specifies the name of the character set that this instance is associated with.',
          }),
      )
      .exactOptional(),
    NcharCharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the NCHAR character set for the Oracle DB instance. This character set specifies the Unicode encoding for data stored in table columns of type NCHAR, NCLOB, or NVARCHAR2.',
          }),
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
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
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
              "The status of a read replica. If the DB instance isn't a read replica, the value is blank.",
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The storage type associated with the DB instance.' }),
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
              'The port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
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
              'If the DB instance is a member of a DB cluster, indicates the name of the DB cluster that the DB instance is a member of.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the DB instance is encrypted.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>StorageEncrypted</code> is enabled, the Amazon Web Services KMS key identifier for the encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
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
              'The Amazon Web Services Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon Web Services CloudTrail log entries whenever the Amazon Web Services KMS key for the DB instance is accessed.',
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the CA certificate for this DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DomainMemberships: z
      .intersection(
        DomainMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'The Active Directory Domain membership records associated with the DB instance.',
          }),
      )
      .exactOptional(),
    CopyTagsToSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether tags are copied from the DB instance to snapshots of the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting. For more information, see <code>DBCluster</code>.</p>",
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
              'The ARN for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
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
              'The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.',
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
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone of the DB instance. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for Microsoft SQL Server DB instances that were created with a time zone specified.',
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
              '<p>Indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled for the DB instance.</p> <p>For a list of engine versions that support IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RDS_Fea_Regions_DB-eng.Feature.IamDatabaseAuthentication.html">IAM database authentication</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.Aurora_Fea_Regions_DB-eng.Feature.IAMdbauth.html">IAM database authentication in Aurora</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PerformanceInsightsEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether Performance Insights is enabled for the DB instance.',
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
              '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days to retain Performance Insights data.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p>',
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
              '<p>A list of log types that this DB instance is configured to export to CloudWatch Logs.</p> <p>Log types vary by DB engine. For information about the log types for each DB engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html">Monitoring Amazon RDS log files</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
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
              'Indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    AssociatedRoles: z
      .intersection(
        DBInstanceRolesSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Identity and Access Management (IAM) roles associated with the DB instance.',
          }),
      )
      .exactOptional(),
    ListenerEndpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'The listener connection endpoint for SQL Server Always On.' }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.',
          }),
      )
      .exactOptional(),
    TagList: TagListSchema.exactOptional(),
    DBInstanceAutomatedBackupsReplications: z
      .intersection(
        DBInstanceAutomatedBackupsReplicationListSchema,
        z
          .any()
          .meta({
            description:
              'The list of replicated automated backups associated with the DB instance.',
          }),
      )
      .exactOptional(),
    CustomerOwnedIpEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether a customer-owned IP address (CoIP) is enabled for an RDS on Outposts DB instance.</p> <p>A <i>CoIP </i>provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AwsBackupRecoveryPointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the recovery point in Amazon Web Services Backup.',
          }),
      )
      .exactOptional(),
    ActivityStreamStatus: z
      .intersection(
        ActivityStreamStatusSchema,
        z.any().meta({ description: 'The status of the database activity stream.' }),
      )
      .exactOptional(),
    ActivityStreamKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.',
          }),
      )
      .exactOptional(),
    ActivityStreamKinesisStreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Kinesis data stream used for the database activity stream.',
          }),
      )
      .exactOptional(),
    ActivityStreamMode: z
      .intersection(
        ActivityStreamModeSchema,
        z
          .any()
          .meta({
            description:
              'The mode of the database activity stream. Database events such as a change or access generate an activity stream event. RDS for Oracle always handles these events asynchronously.',
          }),
      )
      .exactOptional(),
    ActivityStreamEngineNativeAuditFieldsIncluded: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether engine-native audit fields are included in the database activity stream.',
          }),
      )
      .exactOptional(),
    AutomationMode: z
      .intersection(
        AutomationModeSchema,
        z
          .any()
          .meta({
            description:
              'The automation mode of the RDS Custom DB instance: <code>full</code> or <code>all paused</code>. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all paused</code>, the instance pauses automation for the duration set by <code>--resume-full-automation-mode-minutes</code>.',
          }),
      )
      .exactOptional(),
    ResumeFullAutomationModeTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation. The minimum value is 60 (default). The maximum value is 1,440.',
          }),
      )
      .exactOptional(),
    CustomIamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    BackupTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location where automated backups and manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    ActivityStreamPolicyStatus: z
      .intersection(
        ActivityStreamPolicyStatusSchema,
        z.any().meta({ description: 'The status of the policy state of the activity stream.' }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage throughput for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p>',
          }),
      )
      .exactOptional(),
    DBSystemId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Oracle system ID (Oracle SID) for a container database (CDB). The Oracle SID is also the name of the CDB. This setting is only valid for RDS Custom DB instances.',
          }),
      )
      .exactOptional(),
    MasterUserSecret: z
      .intersection(
        MasterUserSecretSchema,
        z
          .any()
          .meta({
            description:
              '<p>The secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    CertificateDetails: z
      .intersection(
        CertificateDetailsSchema,
        z.any().meta({ description: "The details of the DB instance's server certificate." }),
      )
      .exactOptional(),
    ReadReplicaSourceDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the source DB cluster if this DB instance is a read replica.',
          }),
      )
      .exactOptional(),
    PercentProgress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The progress of the storage optimization operation as a percentage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details of an Amazon RDS DB instance.</p> <p>This data type is used as a response element in the operations <code>CreateDBInstance</code>, <code>CreateDBInstanceReadReplica</code>, <code>DeleteDBInstance</code>, <code>DescribeDBInstances</code>, <code>ModifyDBInstance</code>, <code>PromoteReadReplica</code>, <code>RebootDBInstance</code>, <code>RestoreDBInstanceFromDBSnapshot</code>, <code>RestoreDBInstanceFromS3</code>, <code>RestoreDBInstanceToPointInTime</code>, <code>StartDBInstance</code>, and <code>StopDBInstance</code>.</p>',
  })
  .meta({ ref: 'DBInstance' })

export type DBInstance = z.infer<typeof DBInstanceSchema>

export const CreateDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'CreateDBInstanceResult' })

export type CreateDBInstanceResult = z.infer<typeof CreateDBInstanceResultSchema>

export const DBInstanceAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceAlreadyExistsFault' })

export type DBInstanceAlreadyExistsFault = z.infer<typeof DBInstanceAlreadyExistsFaultSchema>

export const InsufficientDBInstanceCapacityFaultSchema = z
  .any()
  .meta({ ref: 'InsufficientDBInstanceCapacityFault' })

export type InsufficientDBInstanceCapacityFault = z.infer<
  typeof InsufficientDBInstanceCapacityFaultSchema
>

export const ProvisionedIopsNotAvailableInAZFaultSchema = z
  .any()
  .meta({ ref: 'ProvisionedIopsNotAvailableInAZFault' })

export type ProvisionedIopsNotAvailableInAZFault = z.infer<
  typeof ProvisionedIopsNotAvailableInAZFaultSchema
>

export const StorageTypeNotSupportedFaultSchema = z
  .any()
  .meta({ ref: 'StorageTypeNotSupportedFault' })

export type StorageTypeNotSupportedFault = z.infer<typeof StorageTypeNotSupportedFaultSchema>

export const AuthorizationNotFoundFaultSchema = z.any().meta({ ref: 'AuthorizationNotFoundFault' })

export type AuthorizationNotFoundFault = z.infer<typeof AuthorizationNotFoundFaultSchema>

export const BackupPolicyNotFoundFaultSchema = z.any().meta({ ref: 'BackupPolicyNotFoundFault' })

export type BackupPolicyNotFoundFault = z.infer<typeof BackupPolicyNotFoundFaultSchema>

export const NetworkTypeNotSupportedSchema = z.any().meta({ ref: 'NetworkTypeNotSupported' })

export type NetworkTypeNotSupported = z.infer<typeof NetworkTypeNotSupportedSchema>

export const CertificateNotFoundFaultSchema = z.any().meta({ ref: 'CertificateNotFoundFault' })

export type CertificateNotFoundFault = z.infer<typeof CertificateNotFoundFaultSchema>

export const CreateDBInstanceReadReplicaResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'CreateDBInstanceReadReplicaResult' })

export type CreateDBInstanceReadReplicaResult = z.infer<
  typeof CreateDBInstanceReadReplicaResultSchema
>

export const DBSubnetGroupNotAllowedFaultSchema = z
  .any()
  .meta({ ref: 'DBSubnetGroupNotAllowedFault' })

export type DBSubnetGroupNotAllowedFault = z.infer<typeof DBSubnetGroupNotAllowedFaultSchema>

export const InvalidDBSubnetGroupFaultSchema = z.any().meta({ ref: 'InvalidDBSubnetGroupFault' })

export type InvalidDBSubnetGroupFault = z.infer<typeof InvalidDBSubnetGroupFaultSchema>

export const CreateDBParameterGroupResultSchema = z
  .object({ DBParameterGroup: DBParameterGroupSchema.exactOptional() })
  .meta({ ref: 'CreateDBParameterGroupResult' })

export type CreateDBParameterGroupResult = z.infer<typeof CreateDBParameterGroupResultSchema>

export const DBProxyStatusSchema = z
  .enum([
    'available',
    'modifying',
    'incompatible-network',
    'insufficient-resource-limits',
    'creating',
    'deleting',
    'suspended',
    'suspending',
    'reactivating',
  ])
  .meta({ ref: 'DBProxyStatus' })

export type DBProxyStatus = z.infer<typeof DBProxyStatusSchema>

export const AuthSchemeSchema = z.literal('SECRETS').meta({ ref: 'AuthScheme' })

export type AuthScheme = z.infer<typeof AuthSchemeSchema>

export const IAMAuthModeSchema = z
  .enum(['DISABLED', 'REQUIRED', 'ENABLED'])
  .meta({ ref: 'IAMAuthMode' })

export type IAMAuthMode = z.infer<typeof IAMAuthModeSchema>

export const ClientPasswordAuthTypeSchema = z
  .enum([
    'MYSQL_NATIVE_PASSWORD',
    'POSTGRES_SCRAM_SHA_256',
    'POSTGRES_MD5',
    'SQL_SERVER_AUTHENTICATION',
  ])
  .meta({ ref: 'ClientPasswordAuthType' })

export type ClientPasswordAuthType = z.infer<typeof ClientPasswordAuthTypeSchema>

export const UserAuthConfigInfoSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-specified description about the authentication used by a proxy to log in as a specific database user.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database user to which the proxy connects.' }),
      )
      .exactOptional(),
    AuthScheme: z
      .intersection(
        AuthSchemeSchema,
        z
          .any()
          .meta({
            description:
              'The type of authentication that the proxy uses for connections from the proxy to the underlying database.',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager.',
          }),
      )
      .exactOptional(),
    IAMAuth: z
      .intersection(
        IAMAuthModeSchema,
        z
          .any()
          .meta({
            description:
              'Whether to require or disallow Amazon Web Services Identity and Access Management (IAM) authentication for connections to the proxy. The <code>ENABLED</code> value is valid only for proxies with RDS for Microsoft SQL Server.',
          }),
      )
      .exactOptional(),
    ClientPasswordAuthType: z
      .intersection(
        ClientPasswordAuthTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of authentication the proxy uses for connections from clients.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the details of authentication used by a proxy to log in as a specific database user.',
  })
  .meta({ ref: 'UserAuthConfigInfo' })

export type UserAuthConfigInfo = z.infer<typeof UserAuthConfigInfoSchema>

export const UserAuthConfigInfoListSchema = z
  .array(UserAuthConfigInfoSchema)
  .meta({ ref: 'UserAuthConfigInfoList' })

export type UserAuthConfigInfoList = z.infer<typeof UserAuthConfigInfoListSchema>

export const DBProxySchema = z
  .object({
    DBProxyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the proxy. This name must be unique for all proxies owned by your Amazon Web Services account in the specified Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    DBProxyArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the proxy.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DBProxyStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of this proxy. A status of <code>available</code> means the proxy is ready to handle requests. Other values indicate that you must wait for the proxy to be ready, or take some action to resolve an issue.',
          }),
      )
      .exactOptional(),
    EngineFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The kinds of databases that the proxy can connect to. This value determines which database network protocol the proxy recognizes when it interprets network traffic to and from the database. <code>MYSQL</code> supports Aurora MySQL, RDS for MariaDB, and RDS for MySQL databases. <code>POSTGRESQL</code> supports Aurora PostgreSQL and RDS for PostgreSQL databases. <code>SQLSERVER</code> supports RDS for Microsoft SQL Server databases.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VPC ID of the DB proxy.' }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'Provides a list of VPC security groups that the proxy belongs to.',
          }),
      )
      .exactOptional(),
    VpcSubnetIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The EC2 subnet IDs for the proxy.' }),
      )
      .exactOptional(),
    Auth: z
      .intersection(
        UserAuthConfigInfoListSchema,
        z
          .any()
          .meta({
            description:
              'One or more data structures specifying the authorization mechanism to connect to the associated RDS DB instance or Aurora DB cluster.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role that the proxy uses to access Amazon Secrets Manager.',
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
              'The endpoint that you can use to connect to the DB proxy. You include the endpoint value in the connection string for a database client application.',
          }),
      )
      .exactOptional(),
    RequireTLS: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Transport Layer Security (TLS) encryption is required for connections to the proxy.',
          }),
      )
      .exactOptional(),
    IdleClientTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of seconds a connection to the proxy can have no activity before the proxy drops the client connection. The proxy keeps the underlying database connection open and puts it back into the connection pool for reuse by later connection requests.</p> <p>Default: 1800 (30 minutes)</p> <p>Constraints: 1 to 28,800</p>',
          }),
      )
      .exactOptional(),
    DebugLogging: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the proxy was first created.' }),
      )
      .exactOptional(),
    UpdatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the proxy was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The data structure representing a proxy managed by the RDS Proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxies</code> action.</p>',
  })
  .meta({ ref: 'DBProxy' })

export type DBProxy = z.infer<typeof DBProxySchema>

export const CreateDBProxyResponseSchema = z
  .object({
    DBProxy: z
      .intersection(
        DBProxySchema,
        z
          .any()
          .meta({
            description: 'The <code>DBProxy</code> structure corresponding to the new proxy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDBProxyResponse' })

export type CreateDBProxyResponse = z.infer<typeof CreateDBProxyResponseSchema>

export const UserAuthConfigSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-specified description about the authentication used by a proxy to log in as a specific database user.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database user to which the proxy connects.' }),
      )
      .exactOptional(),
    AuthScheme: z
      .intersection(
        AuthSchemeSchema,
        z
          .any()
          .meta({
            description:
              'The type of authentication that the proxy uses for connections from the proxy to the underlying database.',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager.',
          }),
      )
      .exactOptional(),
    IAMAuth: z
      .intersection(
        IAMAuthModeSchema,
        z
          .any()
          .meta({
            description:
              'Whether to require or disallow Amazon Web Services Identity and Access Management (IAM) authentication for connections to the proxy. The <code>ENABLED</code> value is valid only for proxies with RDS for Microsoft SQL Server.',
          }),
      )
      .exactOptional(),
    ClientPasswordAuthType: z
      .intersection(
        ClientPasswordAuthTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of authentication the proxy uses for connections from clients.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the details of authentication used by a proxy to log in as a specific database user.',
  })
  .meta({ ref: 'UserAuthConfig' })

export type UserAuthConfig = z.infer<typeof UserAuthConfigSchema>

export const DBProxyAlreadyExistsFaultSchema = z.any().meta({ ref: 'DBProxyAlreadyExistsFault' })

export type DBProxyAlreadyExistsFault = z.infer<typeof DBProxyAlreadyExistsFaultSchema>

export const DBProxyQuotaExceededFaultSchema = z.any().meta({ ref: 'DBProxyQuotaExceededFault' })

export type DBProxyQuotaExceededFault = z.infer<typeof DBProxyQuotaExceededFaultSchema>

export const DBProxyEndpointStatusSchema = z
  .enum([
    'available',
    'modifying',
    'incompatible-network',
    'insufficient-resource-limits',
    'creating',
    'deleting',
  ])
  .meta({ ref: 'DBProxyEndpointStatus' })

export type DBProxyEndpointStatus = z.infer<typeof DBProxyEndpointStatusSchema>

export const DBProxyEndpointTargetRoleSchema = z
  .enum(['READ_WRITE', 'READ_ONLY'])
  .meta({ ref: 'DBProxyEndpointTargetRole' })

export type DBProxyEndpointTargetRole = z.infer<typeof DBProxyEndpointTargetRoleSchema>

export const DBProxyEndpointSchema = z
  .object({
    DBProxyEndpointName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name for the DB proxy endpoint. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    DBProxyEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the DB proxy endpoint.' }),
      )
      .exactOptional(),
    DBProxyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the DB proxy that is associated with this DB proxy endpoint.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DBProxyEndpointStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of this DB proxy endpoint. A status of <code>available</code> means the endpoint is ready to handle requests. Other values indicate that you must wait for the endpoint to be ready, or take some action to resolve an issue.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VPC ID of the DB proxy endpoint.' }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Provides a list of VPC security groups that the DB proxy endpoint belongs to.',
          }),
      )
      .exactOptional(),
    VpcSubnetIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The EC2 subnet IDs for the DB proxy endpoint.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint that you can use to connect to the DB proxy. You include the endpoint value in the connection string for a database client application.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The date and time when the DB proxy endpoint was first created.' }),
      )
      .exactOptional(),
    TargetRole: z
      .intersection(
        DBProxyEndpointTargetRoleSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the DB proxy endpoint can be used for read/write or read-only operations.',
          }),
      )
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether this endpoint is the default endpoint for the associated DB proxy. Default DB proxy endpoints always have read/write capability. Other endpoints that you associate with the DB proxy can be either read/write or read-only.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The data structure representing an endpoint associated with a DB proxy. RDS automatically creates one endpoint for each DB proxy. For Aurora DB clusters, you can associate additional endpoints with the same DB proxy. These endpoints can be read/write or read-only. They can also reside in different VPCs than the associated DB proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyEndpoints</code> operation.</p>',
  })
  .meta({ ref: 'DBProxyEndpoint' })

export type DBProxyEndpoint = z.infer<typeof DBProxyEndpointSchema>

export const CreateDBProxyEndpointResponseSchema = z
  .object({
    DBProxyEndpoint: z
      .intersection(
        DBProxyEndpointSchema,
        z
          .any()
          .meta({
            description:
              "The <code>DBProxyEndpoint</code> object that is created by the API operation. The DB proxy endpoint that you create might provide capabilities such as read/write or read-only operations, or using a different VPC than the proxy's default VPC.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDBProxyEndpointResponse' })

export type CreateDBProxyEndpointResponse = z.infer<typeof CreateDBProxyEndpointResponseSchema>

export const DBProxyEndpointAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBProxyEndpointAlreadyExistsFault' })

export type DBProxyEndpointAlreadyExistsFault = z.infer<
  typeof DBProxyEndpointAlreadyExistsFaultSchema
>

export const DBProxyEndpointQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBProxyEndpointQuotaExceededFault' })

export type DBProxyEndpointQuotaExceededFault = z.infer<
  typeof DBProxyEndpointQuotaExceededFaultSchema
>

export const InvalidDBProxyStateFaultSchema = z.any().meta({ ref: 'InvalidDBProxyStateFault' })

export type InvalidDBProxyStateFault = z.infer<typeof InvalidDBProxyStateFaultSchema>

export const CreateDBSecurityGroupResultSchema = z
  .object({ DBSecurityGroup: DBSecurityGroupSchema.exactOptional() })
  .meta({ ref: 'CreateDBSecurityGroupResult' })

export type CreateDBSecurityGroupResult = z.infer<typeof CreateDBSecurityGroupResultSchema>

export const DBSecurityGroupAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBSecurityGroupAlreadyExistsFault' })

export type DBSecurityGroupAlreadyExistsFault = z.infer<
  typeof DBSecurityGroupAlreadyExistsFaultSchema
>

export const DBSecurityGroupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBSecurityGroupQuotaExceededFault' })

export type DBSecurityGroupQuotaExceededFault = z.infer<
  typeof DBSecurityGroupQuotaExceededFaultSchema
>

export const DBSecurityGroupNotSupportedFaultSchema = z
  .any()
  .meta({ ref: 'DBSecurityGroupNotSupportedFault' })

export type DBSecurityGroupNotSupportedFault = z.infer<
  typeof DBSecurityGroupNotSupportedFaultSchema
>

export const CreateDBSnapshotResultSchema = z
  .object({ DBSnapshot: DBSnapshotSchema.exactOptional() })
  .meta({ ref: 'CreateDBSnapshotResult' })

export type CreateDBSnapshotResult = z.infer<typeof CreateDBSnapshotResultSchema>

export const CreateDBSubnetGroupResultSchema = z
  .object({ DBSubnetGroup: DBSubnetGroupSchema.exactOptional() })
  .meta({ ref: 'CreateDBSubnetGroupResult' })

export type CreateDBSubnetGroupResult = z.infer<typeof CreateDBSubnetGroupResultSchema>

export const DBSubnetGroupAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'DBSubnetGroupAlreadyExistsFault' })

export type DBSubnetGroupAlreadyExistsFault = z.infer<typeof DBSubnetGroupAlreadyExistsFaultSchema>

export const DBSubnetGroupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBSubnetGroupQuotaExceededFault' })

export type DBSubnetGroupQuotaExceededFault = z.infer<typeof DBSubnetGroupQuotaExceededFaultSchema>

export const DBSubnetQuotaExceededFaultSchema = z.any().meta({ ref: 'DBSubnetQuotaExceededFault' })

export type DBSubnetQuotaExceededFault = z.infer<typeof DBSubnetQuotaExceededFaultSchema>

export const CreateEventSubscriptionResultSchema = z
  .object({ EventSubscription: EventSubscriptionSchema.exactOptional() })
  .meta({ ref: 'CreateEventSubscriptionResult' })

export type CreateEventSubscriptionResult = z.infer<typeof CreateEventSubscriptionResultSchema>

export const EventSubscriptionQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'EventSubscriptionQuotaExceededFault' })

export type EventSubscriptionQuotaExceededFault = z.infer<
  typeof EventSubscriptionQuotaExceededFaultSchema
>

export const SubscriptionAlreadyExistFaultSchema = z
  .any()
  .meta({ ref: 'SubscriptionAlreadyExistFault' })

export type SubscriptionAlreadyExistFault = z.infer<typeof SubscriptionAlreadyExistFaultSchema>

export const SNSInvalidTopicFaultSchema = z.any().meta({ ref: 'SNSInvalidTopicFault' })

export type SNSInvalidTopicFault = z.infer<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = z.any().meta({ ref: 'SNSNoAuthorizationFault' })

export type SNSNoAuthorizationFault = z.infer<typeof SNSNoAuthorizationFaultSchema>

export const SNSTopicArnNotFoundFaultSchema = z.any().meta({ ref: 'SNSTopicArnNotFoundFault' })

export type SNSTopicArnNotFoundFault = z.infer<typeof SNSTopicArnNotFoundFaultSchema>

export const SubscriptionCategoryNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'SubscriptionCategoryNotFoundFault' })

export type SubscriptionCategoryNotFoundFault = z.infer<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const ReadersArnListSchema = z.array(StringSchema).meta({ ref: 'ReadersArnList' })

export type ReadersArnList = z.infer<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = z
  .object({
    DBClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for each Aurora cluster.' }),
      )
      .exactOptional(),
    Readers: z
      .intersection(
        ReadersArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global database.',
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
              'Specifies whether the Aurora cluster is the primary cluster (that is, has read-write capability) for the Aurora global database with which it is associated.',
          }),
      )
      .exactOptional(),
    GlobalWriteForwardingStatus: z
      .intersection(
        WriteForwardingStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a secondary cluster in an Aurora global database has write forwarding enabled, not enabled, or is in the process of enabling it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A data structure with information about any primary and secondary clusters associated with an Aurora global database.',
  })
  .meta({ ref: 'GlobalClusterMember' })

export type GlobalClusterMember = z.infer<typeof GlobalClusterMemberSchema>

export const GlobalClusterMemberListSchema = z
  .array(z.intersection(GlobalClusterMemberSchema, z.any()))
  .meta({ ref: 'GlobalClusterMemberList' })

export type GlobalClusterMemberList = z.infer<typeof GlobalClusterMemberListSchema>

export const FailoverStatusSchema = z
  .enum(['pending', 'failing-over', 'cancelling'])
  .meta({ ref: 'FailoverStatus' })

export type FailoverStatus = z.infer<typeof FailoverStatusSchema>

export const FailoverStateSchema = z
  .object({
    Status: z
      .intersection(
        FailoverStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the Aurora global database (<a>GlobalCluster</a>). Possible values are as follows:</p> <ul> <li> <p>pending &#x96; A request to fail over the Aurora global database (<a>GlobalCluster</a>) has been received by the service. The <code>GlobalCluster</code>'s primary DB cluster and the specified secondary DB cluster are being verified before the failover process can start.</p> </li> <li> <p>failing-over &#x96; This status covers the range of Aurora internal operations that take place during the failover process, such as demoting the primary Aurora DB cluster, promoting the secondary Aurora DB, and synchronizing replicas.</p> </li> <li> <p>cancelling &#x96; The request to fail over the Aurora global database (<a>GlobalCluster</a>) was cancelled and the primary Aurora DB cluster and the selected secondary Aurora DB cluster are returning to their previous states.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    FromDbClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Aurora DB cluster that is currently being demoted, and which is associated with this state.',
          }),
      )
      .exactOptional(),
    ToDbClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Aurora DB cluster that is currently being promoted, and which is associated with this state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the state of scheduled or in-process failover operations on an Aurora global database (<a>GlobalCluster</a>). This Data type is empty unless a failover operation is scheduled or is currently underway on the Aurora global database.',
  })
  .meta({ ref: 'FailoverState' })

export type FailoverState = z.infer<typeof FailoverStateSchema>

export const GlobalClusterSchema = z
  .object({
    GlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database cluster.',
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
              'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in Amazon Web Services CloudTrail log entries whenever the Amazon Web Services KMS key for the DB cluster is accessed.',
          }),
      )
      .exactOptional(),
    GlobalClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the global database cluster.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Specifies the current state of this global database cluster.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Aurora database engine used by the global database cluster.' }),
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
        z
          .any()
          .meta({
            description: 'The default database name within the new global database cluster.',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'The storage encryption setting for the global database cluster.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'The deletion protection setting for the new global database cluster.',
          }),
      )
      .exactOptional(),
    GlobalClusterMembers: z
      .intersection(
        GlobalClusterMemberListSchema,
        z
          .any()
          .meta({
            description:
              'The list of primary and secondary clusters within the global database cluster.',
          }),
      )
      .exactOptional(),
    FailoverState: z
      .intersection(
        FailoverStateSchema,
        z
          .any()
          .meta({
            description:
              'A data object containing all properties for the current state of an in-process or pending failover process for this Aurora global database. This object is empty unless the <a>FailoverGlobalCluster</a> API operation has been called on this Aurora global database (<a>GlobalCluster</a>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A data type representing an Aurora global database.' })
  .meta({ ref: 'GlobalCluster' })

export type GlobalCluster = z.infer<typeof GlobalClusterSchema>

export const CreateGlobalClusterResultSchema = z
  .object({ GlobalCluster: GlobalClusterSchema.exactOptional() })
  .meta({ ref: 'CreateGlobalClusterResult' })

export type CreateGlobalClusterResult = z.infer<typeof CreateGlobalClusterResultSchema>

export const GlobalClusterAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'GlobalClusterAlreadyExistsFault' })

export type GlobalClusterAlreadyExistsFault = z.infer<typeof GlobalClusterAlreadyExistsFaultSchema>

export const GlobalClusterQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'GlobalClusterQuotaExceededFault' })

export type GlobalClusterQuotaExceededFault = z.infer<typeof GlobalClusterQuotaExceededFaultSchema>

export const CreateOptionGroupResultSchema = z
  .object({ OptionGroup: OptionGroupSchema.exactOptional() })
  .meta({ ref: 'CreateOptionGroupResult' })

export type CreateOptionGroupResult = z.infer<typeof CreateOptionGroupResultSchema>

export const DeleteBlueGreenDeploymentResponseSchema = z
  .object({ BlueGreenDeployment: BlueGreenDeploymentSchema.exactOptional() })
  .meta({ ref: 'DeleteBlueGreenDeploymentResponse' })

export type DeleteBlueGreenDeploymentResponse = z.infer<
  typeof DeleteBlueGreenDeploymentResponseSchema
>

export const InvalidBlueGreenDeploymentStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidBlueGreenDeploymentStateFault' })

export type InvalidBlueGreenDeploymentStateFault = z.infer<
  typeof InvalidBlueGreenDeploymentStateFaultSchema
>

export const CustomDBEngineVersionNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'CustomDBEngineVersionNotFoundFault' })

export type CustomDBEngineVersionNotFoundFault = z.infer<
  typeof CustomDBEngineVersionNotFoundFaultSchema
>

export const InvalidCustomDBEngineVersionStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidCustomDBEngineVersionStateFault' })

export type InvalidCustomDBEngineVersionStateFault = z.infer<
  typeof InvalidCustomDBEngineVersionStateFaultSchema
>

export const DeleteDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'DeleteDBClusterResult' })

export type DeleteDBClusterResult = z.infer<typeof DeleteDBClusterResultSchema>

export const DBClusterAutomatedBackupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterAutomatedBackupQuotaExceededFault' })

export type DBClusterAutomatedBackupQuotaExceededFault = z.infer<
  typeof DBClusterAutomatedBackupQuotaExceededFaultSchema
>

export const RestoreWindowSchema = z
  .object({
    EarliestTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The earliest time you can restore an instance to.' }),
      )
      .exactOptional(),
    LatestTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The latest time you can restore an instance to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Earliest and latest time an instance can be restored to:' })
  .meta({ ref: 'RestoreWindow' })

export type RestoreWindow = z.infer<typeof RestoreWindowSchema>

export const DBClusterAutomatedBackupSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database engine for this automated backup.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The VPC ID associated with the DB cluster.' }),
      )
      .exactOptional(),
    DBClusterAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the automated backups.' }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    RestoreWindow: RestoreWindowSchema.exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master user name of the automated backup.' }),
      )
      .exactOptional(),
    DbClusterResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region associated with the automated backup.',
          }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The license model information for this DB cluster automated backup.',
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
              '<p>A list of status information for an automated backup:</p> <ul> <li> <p> <code>retained</code> - Automated backups for deleted clusters.</p> </li> </ul>',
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
              'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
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
              'The time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the source DB cluster is encrypted.' }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "For all database engines except Amazon Aurora, <code>AllocatedStorage</code> specifies the allocated storage size in gibibytes (GiB). For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version of the database engine for the automated backup.' }),
      )
      .exactOptional(),
    DBClusterArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the source DB cluster.' }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The retention period for the automated backups.' }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The engine mode of the database engine for the automated backup.',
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
              'The Availability Zones where instances in the DB cluster can be created. For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a>.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port number that the automated backup used for connections.</p> <p>Default: Inherits from the source DB cluster</p> <p>Valid Values: <code>1150-65535</code> </p>',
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
              '<p>The Amazon Web Services KMS key ID for an automated backup.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage type associated with the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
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
              '<p>The IOPS (I/O operations per second) value for the automated backup.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An automated backup of a DB cluster. It consists of system backups, transaction logs, and the database cluster properties that existed at the time you deleted the source cluster.',
  })
  .meta({ ref: 'DBClusterAutomatedBackup' })

export type DBClusterAutomatedBackup = z.infer<typeof DBClusterAutomatedBackupSchema>

export const DeleteDBClusterAutomatedBackupResultSchema = z
  .object({ DBClusterAutomatedBackup: DBClusterAutomatedBackupSchema.exactOptional() })
  .meta({ ref: 'DeleteDBClusterAutomatedBackupResult' })

export type DeleteDBClusterAutomatedBackupResult = z.infer<
  typeof DeleteDBClusterAutomatedBackupResultSchema
>

export const InvalidDBClusterAutomatedBackupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBClusterAutomatedBackupStateFault' })

export type InvalidDBClusterAutomatedBackupStateFault = z.infer<
  typeof InvalidDBClusterAutomatedBackupStateFaultSchema
>

export const DBClusterAutomatedBackupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterAutomatedBackupNotFoundFault' })

export type DBClusterAutomatedBackupNotFoundFault = z.infer<
  typeof DBClusterAutomatedBackupNotFoundFaultSchema
>

export const InvalidDBClusterEndpointStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBClusterEndpointStateFault' })

export type InvalidDBClusterEndpointStateFault = z.infer<
  typeof InvalidDBClusterEndpointStateFaultSchema
>

export const DBClusterEndpointNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterEndpointNotFoundFault' })

export type DBClusterEndpointNotFoundFault = z.infer<typeof DBClusterEndpointNotFoundFaultSchema>

export const InvalidDBParameterGroupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBParameterGroupStateFault' })

export type InvalidDBParameterGroupStateFault = z.infer<
  typeof InvalidDBParameterGroupStateFaultSchema
>

export const DeleteDBClusterSnapshotResultSchema = z
  .object({ DBClusterSnapshot: DBClusterSnapshotSchema.exactOptional() })
  .meta({ ref: 'DeleteDBClusterSnapshotResult' })

export type DeleteDBClusterSnapshotResult = z.infer<typeof DeleteDBClusterSnapshotResultSchema>

export const DeleteDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'DeleteDBInstanceResult' })

export type DeleteDBInstanceResult = z.infer<typeof DeleteDBInstanceResultSchema>

export const DBInstanceAutomatedBackupQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceAutomatedBackupQuotaExceededFault' })

export type DBInstanceAutomatedBackupQuotaExceededFault = z.infer<
  typeof DBInstanceAutomatedBackupQuotaExceededFaultSchema
>

export const DBInstanceAutomatedBackupSchema = z
  .object({
    DBInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the automated backups.' }),
      )
      .exactOptional(),
    DbiResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region associated with the automated backup.',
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
              "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    RestoreWindow: z
      .intersection(
        RestoreWindowSchema,
        z.any().meta({ description: 'Earliest and latest time an instance can be restored to.' }),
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
        z
          .any()
          .meta({
            description:
              '<p>Provides a list of status information for an automated backup:</p> <ul> <li> <p> <code>active</code> - Automated backups for current instances.</p> </li> <li> <p> <code>retained</code> - Automated backups for deleted instances.</p> </li> <li> <p> <code>creating</code> - Automated backups that are waiting for the first automated snapshot to be available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port number that the automated backup used for connections.</p> <p>Default: Inherits from the source DB instance</p> <p>Valid Values: <code>1150-65535</code> </p>',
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
              'The Availability Zone that the automated backup was created in. For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a>.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides the VPC ID associated with the DB instance.' }),
      )
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'Provides the date and time that the DB instance was created.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The master user name of an automated backup.' }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database engine for this automated backup.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The version of the database engine for the automated backup.' }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'License model information for the automated backup.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The IOPS (I/O operations per second) value for the automated backup.',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The option group the automated backup is associated with. If omitted, the default option group for the engine specified is used.',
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
              'The ARN from the key store with which the automated backup is associated for TDE encryption.',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the automated backup is encrypted.' }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the storage type associated with the automated backup.',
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
              '<p>The Amazon Web Services KMS key ID for an automated backup.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone of the automated backup. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for Microsoft SQL Server DB instances that were created with a time zone specified.',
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
              'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          }),
      )
      .exactOptional(),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The retention period for the automated backups.' }),
      )
      .exactOptional(),
    DBInstanceAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) for the replicated automated backups.',
          }),
      )
      .exactOptional(),
    DBInstanceAutomatedBackupsReplications: z
      .intersection(
        DBInstanceAutomatedBackupsReplicationListSchema,
        z
          .any()
          .meta({
            description:
              'The list of replications to different Amazon Web Services Regions associated with the automated backup.',
          }),
      )
      .exactOptional(),
    BackupTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies where automated backups are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Specifies the storage throughput for the automated backup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An automated backup of a DB instance. It consists of system backups, transaction logs, and the database instance properties that existed at the time you deleted the source instance.',
  })
  .meta({ ref: 'DBInstanceAutomatedBackup' })

export type DBInstanceAutomatedBackup = z.infer<typeof DBInstanceAutomatedBackupSchema>

export const DeleteDBInstanceAutomatedBackupResultSchema = z
  .object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema.exactOptional() })
  .meta({ ref: 'DeleteDBInstanceAutomatedBackupResult' })

export type DeleteDBInstanceAutomatedBackupResult = z.infer<
  typeof DeleteDBInstanceAutomatedBackupResultSchema
>

export const InvalidDBInstanceAutomatedBackupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBInstanceAutomatedBackupStateFault' })

export type InvalidDBInstanceAutomatedBackupStateFault = z.infer<
  typeof InvalidDBInstanceAutomatedBackupStateFaultSchema
>

export const DBInstanceAutomatedBackupNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceAutomatedBackupNotFoundFault' })

export type DBInstanceAutomatedBackupNotFoundFault = z.infer<
  typeof DBInstanceAutomatedBackupNotFoundFaultSchema
>

export const DeleteDBProxyResponseSchema = z
  .object({
    DBProxy: z
      .intersection(
        DBProxySchema,
        z
          .any()
          .meta({
            description:
              'The data structure representing the details of the DB proxy that you delete.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDBProxyResponse' })

export type DeleteDBProxyResponse = z.infer<typeof DeleteDBProxyResponseSchema>

export const DeleteDBProxyEndpointResponseSchema = z
  .object({
    DBProxyEndpoint: z
      .intersection(
        DBProxyEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The data structure representing the details of the DB proxy endpoint that you delete.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDBProxyEndpointResponse' })

export type DeleteDBProxyEndpointResponse = z.infer<typeof DeleteDBProxyEndpointResponseSchema>

export const DBProxyEndpointNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBProxyEndpointNotFoundFault' })

export type DBProxyEndpointNotFoundFault = z.infer<typeof DBProxyEndpointNotFoundFaultSchema>

export const InvalidDBProxyEndpointStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBProxyEndpointStateFault' })

export type InvalidDBProxyEndpointStateFault = z.infer<
  typeof InvalidDBProxyEndpointStateFaultSchema
>

export const DeleteDBSnapshotResultSchema = z
  .object({ DBSnapshot: DBSnapshotSchema.exactOptional() })
  .meta({ ref: 'DeleteDBSnapshotResult' })

export type DeleteDBSnapshotResult = z.infer<typeof DeleteDBSnapshotResultSchema>

export const InvalidDBSubnetStateFaultSchema = z.any().meta({ ref: 'InvalidDBSubnetStateFault' })

export type InvalidDBSubnetStateFault = z.infer<typeof InvalidDBSubnetStateFaultSchema>

export const DeleteEventSubscriptionResultSchema = z
  .object({ EventSubscription: EventSubscriptionSchema.exactOptional() })
  .meta({ ref: 'DeleteEventSubscriptionResult' })

export type DeleteEventSubscriptionResult = z.infer<typeof DeleteEventSubscriptionResultSchema>

export const InvalidEventSubscriptionStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidEventSubscriptionStateFault' })

export type InvalidEventSubscriptionStateFault = z.infer<
  typeof InvalidEventSubscriptionStateFaultSchema
>

export const DeleteGlobalClusterResultSchema = z
  .object({ GlobalCluster: GlobalClusterSchema.exactOptional() })
  .meta({ ref: 'DeleteGlobalClusterResult' })

export type DeleteGlobalClusterResult = z.infer<typeof DeleteGlobalClusterResultSchema>

export const InvalidOptionGroupStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidOptionGroupStateFault' })

export type InvalidOptionGroupStateFault = z.infer<typeof InvalidOptionGroupStateFaultSchema>

export const DeregisterDBProxyTargetsResponseSchema = z
  .object({})
  .meta({ ref: 'DeregisterDBProxyTargetsResponse' })

export type DeregisterDBProxyTargetsResponse = z.infer<
  typeof DeregisterDBProxyTargetsResponseSchema
>

export const DBProxyTargetNotFoundFaultSchema = z.any().meta({ ref: 'DBProxyTargetNotFoundFault' })

export type DBProxyTargetNotFoundFault = z.infer<typeof DBProxyTargetNotFoundFaultSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const AccountQuotaSchema = z
  .object({
    AccountQuotaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon RDS quota for this Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Used: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The amount currently used toward the quota maximum.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The maximum allowed value for the quota.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a quota for an Amazon Web Services account.</p> <p>The following are account quotas:</p> <ul> <li> <p> <code>AllocatedStorage</code> - The total allocated storage per account, in GiB. The used value is the total allocated storage in the account, in GiB.</p> </li> <li> <p> <code>AuthorizationsPerDBSecurityGroup</code> - The number of ingress rules per DB security group. The used value is the highest number of ingress rules in a DB security group in the account. Other DB security groups in the account might have a lower number of ingress rules.</p> </li> <li> <p> <code>CustomEndpointsPerDBCluster</code> - The number of custom endpoints per DB cluster. The used value is the highest number of custom endpoints in a DB clusters in the account. Other DB clusters in the account might have a lower number of custom endpoints.</p> </li> <li> <p> <code>DBClusterParameterGroups</code> - The number of DB cluster parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB cluster parameter groups in the account.</p> </li> <li> <p> <code>DBClusterRoles</code> - The number of associated Amazon Web Services Identity and Access Management (IAM) roles per DB cluster. The used value is the highest number of associated IAM roles for a DB cluster in the account. Other DB clusters in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBClusters</code> - The number of DB clusters per account. The used value is the count of DB clusters in the account.</p> </li> <li> <p> <code>DBInstanceRoles</code> - The number of associated IAM roles per DB instance. The used value is the highest number of associated IAM roles for a DB instance in the account. Other DB instances in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBInstances</code> - The number of DB instances per account. The used value is the count of the DB instances in the account.</p> <p>Amazon RDS DB instances, Amazon Aurora DB instances, Amazon Neptune instances, and Amazon DocumentDB instances apply to this quota.</p> </li> <li> <p> <code>DBParameterGroups</code> - The number of DB parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB parameter groups in the account.</p> </li> <li> <p> <code>DBSecurityGroups</code> - The number of DB security groups (not VPC security groups) per account, excluding the default security group. The used value is the count of nondefault DB security groups in the account.</p> </li> <li> <p> <code>DBSubnetGroups</code> - The number of DB subnet groups per account. The used value is the count of the DB subnet groups in the account.</p> </li> <li> <p> <code>EventSubscriptions</code> - The number of event subscriptions per account. The used value is the count of the event subscriptions in the account.</p> </li> <li> <p> <code>ManualClusterSnapshots</code> - The number of manual DB cluster snapshots per account. The used value is the count of the manual DB cluster snapshots in the account.</p> </li> <li> <p> <code>ManualSnapshots</code> - The number of manual DB instance snapshots per account. The used value is the count of the manual DB instance snapshots in the account.</p> </li> <li> <p> <code>OptionGroups</code> - The number of DB option groups per account, excluding default option groups. The used value is the count of nondefault DB option groups in the account.</p> </li> <li> <p> <code>ReadReplicasPerMaster</code> - The number of read replicas per DB instance. The used value is the highest number of read replicas for a DB instance in the account. Other DB instances in the account might have a lower number of read replicas.</p> </li> <li> <p> <code>ReservedDBInstances</code> - The number of reserved DB instances per account. The used value is the count of the active reserved DB instances in the account.</p> </li> <li> <p> <code>SubnetsPerDBSubnetGroup</code> - The number of subnets per DB subnet group. The used value is highest number of subnets for a DB subnet group in the account. Other DB subnet groups in the account might have a lower number of subnets.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html">Quotas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html">Quotas for Amazon Aurora</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'AccountQuota' })

export type AccountQuota = z.infer<typeof AccountQuotaSchema>

export const AccountQuotaListSchema = z
  .array(z.intersection(AccountQuotaSchema, z.any()))
  .meta({ ref: 'AccountQuotaList' })

export type AccountQuotaList = z.infer<typeof AccountQuotaListSchema>

export const AccountAttributesMessageSchema = z
  .object({
    AccountQuotas: z
      .intersection(
        AccountQuotaListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>AccountQuota</code> objects. Within this list, each quota has a name, a count of usage toward the quota maximum, and a maximum value for the quota.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data returned by the <b>DescribeAccountAttributes</b> action.' })
  .meta({ ref: 'AccountAttributesMessage' })

export type AccountAttributesMessage = z.infer<typeof AccountAttributesMessageSchema>

export const BlueGreenDeploymentListSchema = z
  .array(BlueGreenDeploymentSchema)
  .meta({ ref: 'BlueGreenDeploymentList' })

export type BlueGreenDeploymentList = z.infer<typeof BlueGreenDeploymentListSchema>

export const DescribeBlueGreenDeploymentsResponseSchema = z
  .object({
    BlueGreenDeployments: z
      .intersection(
        BlueGreenDeploymentListSchema,
        z
          .any()
          .meta({
            description:
              'A list of blue/green deployments in the current account and Amazon Web Services Region.',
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
              'A pagination token that can be used in a later <code>DescribeBlueGreenDeployments</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeBlueGreenDeploymentsResponse' })

export type DescribeBlueGreenDeploymentsResponse = z.infer<
  typeof DescribeBlueGreenDeploymentsResponseSchema
>

export const FilterValueListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'FilterValueList' })

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
    ),
    Values: z.intersection(
      FilterValueListSchema,
      z.any().meta({ description: 'One or more filter values. Filter values are case-sensitive.' }),
    ),
  })
  .meta({
    description:
      '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
  })
  .meta({ ref: 'Filter' })

export type Filter = z.infer<typeof FilterSchema>

export const CertificateSchema = z
  .object({
    CertificateIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique key that identifies a certificate.' }),
      )
      .exactOptional(),
    CertificateType: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of the certificate.' }))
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
        z.any().meta({ description: 'The starting date from which the certificate is valid.' }),
      )
      .exactOptional(),
    ValidTill: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The final date that the certificate continues to be valid.' }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the certificate.' }),
      )
      .exactOptional(),
    CustomerOverride: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'Whether there is an override for the default certificate identifier.',
          }),
      )
      .exactOptional(),
    CustomerOverrideValidTill: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'If there is an override for the default certificate identifier, when the override expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A CA certificate for an Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateListSchema = z
  .array(z.intersection(CertificateSchema, z.any()))
  .meta({ ref: 'CertificateList' })

export type CertificateList = z.infer<typeof CertificateListSchema>

export const CertificateMessageSchema = z
  .object({
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({
            description:
              'The list of <code>Certificate</code> objects for the Amazon Web Services account.',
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
              'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data returned by the <b>DescribeCertificates</b> action.' })
  .meta({ ref: 'CertificateMessage' })

export type CertificateMessage = z.infer<typeof CertificateMessageSchema>

export const DBClusterAutomatedBackupListSchema = z
  .array(z.intersection(DBClusterAutomatedBackupSchema, z.any()))
  .meta({ ref: 'DBClusterAutomatedBackupList' })

export type DBClusterAutomatedBackupList = z.infer<typeof DBClusterAutomatedBackupListSchema>

export const DBClusterAutomatedBackupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBClusterAutomatedBackups: z
      .intersection(
        DBClusterAutomatedBackupListSchema,
        z.any().meta({ description: 'A list of <code>DBClusterAutomatedBackup</code> backups.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DBClusterAutomatedBackupMessage' })

export type DBClusterAutomatedBackupMessage = z.infer<typeof DBClusterAutomatedBackupMessageSchema>

export const DBClusterBacktrackListSchema = z
  .array(z.intersection(DBClusterBacktrackSchema, z.any()))
  .meta({ ref: 'DBClusterBacktrackList' })

export type DBClusterBacktrackList = z.infer<typeof DBClusterBacktrackListSchema>

export const DBClusterBacktrackMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token that can be used in a later <code>DescribeDBClusterBacktracks</code> request.',
          }),
      )
      .exactOptional(),
    DBClusterBacktracks: z
      .intersection(
        DBClusterBacktrackListSchema,
        z.any().meta({ description: 'Contains a list of backtracks for the user.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBClusterBacktracks</code> action.',
  })
  .meta({ ref: 'DBClusterBacktrackMessage' })

export type DBClusterBacktrackMessage = z.infer<typeof DBClusterBacktrackMessageSchema>

export const DBClusterBacktrackNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBClusterBacktrackNotFoundFault' })

export type DBClusterBacktrackNotFoundFault = z.infer<typeof DBClusterBacktrackNotFoundFaultSchema>

export const DBClusterEndpointListSchema = z
  .array(z.intersection(DBClusterEndpointSchema, z.any()))
  .meta({ ref: 'DBClusterEndpointList' })

export type DBClusterEndpointList = z.infer<typeof DBClusterEndpointListSchema>

export const DBClusterEndpointMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
  .meta({ ref: 'DBClusterEndpointMessage' })

export type DBClusterEndpointMessage = z.infer<typeof DBClusterEndpointMessageSchema>

export const DBClusterParameterGroupListSchema = z
  .array(z.intersection(DBClusterParameterGroupSchema, z.any()))
  .meta({ ref: 'DBClusterParameterGroupList' })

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
              'An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DBClusterParameterGroupsMessage' })

export type DBClusterParameterGroupsMessage = z.infer<typeof DBClusterParameterGroupsMessageSchema>

export const ApplyMethodSchema = z
  .enum(['immediate', 'pending-reboot'])
  .meta({ ref: 'ApplyMethod' })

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
              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
    SupportedEngineModes: z
      .intersection(
        EngineModeListSchema,
        z.any().meta({ description: 'The valid DB engine modes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
  })
  .meta({ ref: 'Parameter' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersListSchema = z
  .array(z.intersection(ParameterSchema, z.any()))
  .meta({ ref: 'ParametersList' })

export type ParametersList = z.infer<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = z
  .object({
    Parameters: z
      .intersection(
        ParametersListSchema,
        z
          .any()
          .meta({
            description: 'Provides a list of parameters for the DB cluster parameter group.',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides details about a DB cluster parameter group including the parameters in the DB cluster parameter group.',
  })
  .meta({ ref: 'DBClusterParameterGroupDetails' })

export type DBClusterParameterGroupDetails = z.infer<typeof DBClusterParameterGroupDetailsSchema>

export const AttributeValueListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'AttributeValueList' })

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
              '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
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
              '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  })
  .meta({ ref: 'DBClusterSnapshotAttribute' })

export type DBClusterSnapshotAttribute = z.infer<typeof DBClusterSnapshotAttributeSchema>

export const DBClusterSnapshotAttributeListSchema = z
  .array(z.intersection(DBClusterSnapshotAttributeSchema, z.any()))
  .meta({ ref: 'DBClusterSnapshotAttributeList' })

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
      '<p>Contains the results of a successful call to the <code>DescribeDBClusterSnapshotAttributes</code> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  })
  .meta({ ref: 'DBClusterSnapshotAttributesResult' })

export type DBClusterSnapshotAttributesResult = z.infer<
  typeof DBClusterSnapshotAttributesResultSchema
>

export const DescribeDBClusterSnapshotAttributesResultSchema = z
  .object({
    DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema.exactOptional(),
  })
  .meta({ ref: 'DescribeDBClusterSnapshotAttributesResult' })

export type DescribeDBClusterSnapshotAttributesResult = z.infer<
  typeof DescribeDBClusterSnapshotAttributesResultSchema
>

export const DBClusterSnapshotListSchema = z
  .array(z.intersection(DBClusterSnapshotSchema, z.any()))
  .meta({ ref: 'DBClusterSnapshotList' })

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
              'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
  .meta({
    description:
      'Provides a list of DB cluster snapshots for the user as the result of a call to the <code>DescribeDBClusterSnapshots</code> action.',
  })
  .meta({ ref: 'DBClusterSnapshotMessage' })

export type DBClusterSnapshotMessage = z.infer<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = z
  .array(z.intersection(DBClusterSchema, z.any()))
  .meta({ ref: 'DBClusterList' })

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
              'A pagination token that can be used in a later <code>DescribeDBClusters</code> request.',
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
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBClusters</code> action.',
  })
  .meta({ ref: 'DBClusterMessage' })

export type DBClusterMessage = z.infer<typeof DBClusterMessageSchema>

export const DBEngineVersionListSchema = z
  .array(z.intersection(DBEngineVersionSchema, z.any()))
  .meta({ ref: 'DBEngineVersionList' })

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
        z.any().meta({ description: 'A list of <code>DBEngineVersion</code> elements.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBEngineVersions</code> action.',
  })
  .meta({ ref: 'DBEngineVersionMessage' })

export type DBEngineVersionMessage = z.infer<typeof DBEngineVersionMessageSchema>

export const DBInstanceAutomatedBackupListSchema = z
  .array(z.intersection(DBInstanceAutomatedBackupSchema, z.any()))
  .meta({ ref: 'DBInstanceAutomatedBackupList' })

export type DBInstanceAutomatedBackupList = z.infer<typeof DBInstanceAutomatedBackupListSchema>

export const DBInstanceAutomatedBackupMessageSchema = z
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
    DBInstanceAutomatedBackups: z
      .intersection(
        DBInstanceAutomatedBackupListSchema,
        z
          .any()
          .meta({ description: 'A list of <code>DBInstanceAutomatedBackup</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBInstanceAutomatedBackups</code> action.',
  })
  .meta({ ref: 'DBInstanceAutomatedBackupMessage' })

export type DBInstanceAutomatedBackupMessage = z.infer<
  typeof DBInstanceAutomatedBackupMessageSchema
>

export const DBInstanceListSchema = z
  .array(z.intersection(DBInstanceSchema, z.any()))
  .meta({ ref: 'DBInstanceList' })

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
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          }),
      )
      .exactOptional(),
    DBInstances: z
      .intersection(
        DBInstanceListSchema,
        z.any().meta({ description: 'A list of <code>DBInstance</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBInstances</code> action.',
  })
  .meta({ ref: 'DBInstanceMessage' })

export type DBInstanceMessage = z.infer<typeof DBInstanceMessageSchema>

export const DescribeDBLogFilesDetailsSchema = z
  .object({
    LogFileName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the log file for the specified DB instance.' }),
      )
      .exactOptional(),
    LastWritten: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'A POSIX timestamp when the last log entry was written.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The size, in bytes, of the log file for the specified DB instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'This data type is used as a response element to <code>DescribeDBLogFiles</code>.',
  })
  .meta({ ref: 'DescribeDBLogFilesDetails' })

export type DescribeDBLogFilesDetails = z.infer<typeof DescribeDBLogFilesDetailsSchema>

export const DescribeDBLogFilesListSchema = z
  .array(z.intersection(DescribeDBLogFilesDetailsSchema, z.any()))
  .meta({ ref: 'DescribeDBLogFilesList' })

export type DescribeDBLogFilesList = z.infer<typeof DescribeDBLogFilesListSchema>

export const DescribeDBLogFilesResponseSchema = z
  .object({
    DescribeDBLogFiles: z
      .intersection(
        DescribeDBLogFilesListSchema,
        z.any().meta({ description: 'The DB log files returned.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token that can be used in a later <code>DescribeDBLogFiles</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from a call to <code>DescribeDBLogFiles</code>.' })
  .meta({ ref: 'DescribeDBLogFilesResponse' })

export type DescribeDBLogFilesResponse = z.infer<typeof DescribeDBLogFilesResponseSchema>

export const DBParameterGroupListSchema = z
  .array(z.intersection(DBParameterGroupSchema, z.any()))
  .meta({ ref: 'DBParameterGroupList' })

export type DBParameterGroupList = z.infer<typeof DBParameterGroupListSchema>

export const DBParameterGroupsMessageSchema = z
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
    DBParameterGroups: z
      .intersection(
        DBParameterGroupListSchema,
        z.any().meta({ description: 'A list of <code>DBParameterGroup</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBParameterGroups</code> action.',
  })
  .meta({ ref: 'DBParameterGroupsMessage' })

export type DBParameterGroupsMessage = z.infer<typeof DBParameterGroupsMessageSchema>

export const DBParameterGroupDetailsSchema = z
  .object({
    Parameters: z
      .intersection(
        ParametersListSchema,
        z.any().meta({ description: 'A list of <code>Parameter</code> values.' }),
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
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBParameters</code> action.',
  })
  .meta({ ref: 'DBParameterGroupDetails' })

export type DBParameterGroupDetails = z.infer<typeof DBParameterGroupDetailsSchema>

export const DBProxyListSchema = z.array(DBProxySchema).meta({ ref: 'DBProxyList' })

export type DBProxyList = z.infer<typeof DBProxyListSchema>

export const DescribeDBProxiesResponseSchema = z
  .object({
    DBProxies: z
      .intersection(
        DBProxyListSchema,
        z
          .any()
          .meta({
            description:
              'A return value representing an arbitrary number of <code>DBProxy</code> data structures.',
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
  .meta({ ref: 'DescribeDBProxiesResponse' })

export type DescribeDBProxiesResponse = z.infer<typeof DescribeDBProxiesResponseSchema>

export const DBProxyEndpointListSchema = z
  .array(DBProxyEndpointSchema)
  .meta({ ref: 'DBProxyEndpointList' })

export type DBProxyEndpointList = z.infer<typeof DBProxyEndpointListSchema>

export const DescribeDBProxyEndpointsResponseSchema = z
  .object({
    DBProxyEndpoints: z
      .intersection(
        DBProxyEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of <code>ProxyEndpoint</code> objects returned by the API operation.',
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
  .meta({ ref: 'DescribeDBProxyEndpointsResponse' })

export type DescribeDBProxyEndpointsResponse = z.infer<
  typeof DescribeDBProxyEndpointsResponseSchema
>

export const ConnectionPoolConfigurationInfoSchema = z
  .object({
    MaxConnectionsPercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.',
          }),
      )
      .exactOptional(),
    MaxIdleConnectionsPercent: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.',
          }),
      )
      .exactOptional(),
    ConnectionBorrowTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.',
          }),
      )
      .exactOptional(),
    SessionPinningFilters: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior. This setting is only supported for MySQL engine family databases. Currently, the only allowed value is <code>EXCLUDE_VARIABLE_SETS</code>.',
          }),
      )
      .exactOptional(),
    InitQuery: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. This setting is empty by default. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Displays the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTarget</code>.',
  })
  .meta({ ref: 'ConnectionPoolConfigurationInfo' })

export type ConnectionPoolConfigurationInfo = z.infer<typeof ConnectionPoolConfigurationInfoSchema>

export const DBProxyTargetGroupSchema = z
  .object({
    DBProxyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier for the RDS proxy associated with this target group.',
          }),
      )
      .exactOptional(),
    TargetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the target group. This name must be unique for all target groups owned by your Amazon Web Services account in the specified Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
    TargetGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) representing the target group.' }),
      )
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether this target group is the first one used for connection requests by the associated proxy. Because each proxy is currently associated with a single target group, currently this setting is always <code>true</code>.',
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
              'The current status of this target group. A status of <code>available</code> means the target group is correctly associated with a database. Other values indicate that you must wait for the target group to be ready, or take some action to resolve an issue.',
          }),
      )
      .exactOptional(),
    ConnectionPoolConfig: z
      .intersection(
        ConnectionPoolConfigurationInfoSchema,
        z
          .any()
          .meta({
            description:
              'The settings that determine the size and behavior of the connection pool for the target group.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the target group was first created.' }),
      )
      .exactOptional(),
    UpdatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the target group was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a set of RDS DB instances, Aurora DB clusters, or both that a proxy can connect to. Currently, each target group is associated with exactly one RDS DB instance or Aurora DB cluster.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargetGroups</code> action.</p>',
  })
  .meta({ ref: 'DBProxyTargetGroup' })

export type DBProxyTargetGroup = z.infer<typeof DBProxyTargetGroupSchema>

export const TargetGroupListSchema = z
  .array(DBProxyTargetGroupSchema)
  .meta({ ref: 'TargetGroupList' })

export type TargetGroupList = z.infer<typeof TargetGroupListSchema>

export const DescribeDBProxyTargetGroupsResponseSchema = z
  .object({
    TargetGroups: z
      .intersection(
        TargetGroupListSchema,
        z
          .any()
          .meta({
            description:
              'An arbitrary number of <code>DBProxyTargetGroup</code> objects, containing details of the corresponding target groups.',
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
  .meta({ ref: 'DescribeDBProxyTargetGroupsResponse' })

export type DescribeDBProxyTargetGroupsResponse = z.infer<
  typeof DescribeDBProxyTargetGroupsResponseSchema
>

export const TargetTypeSchema = z
  .enum(['RDS_INSTANCE', 'RDS_SERVERLESS_ENDPOINT', 'TRACKED_CLUSTER'])
  .meta({ ref: 'TargetType' })

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetRoleSchema = z
  .enum(['READ_WRITE', 'READ_ONLY', 'UNKNOWN'])
  .meta({ ref: 'TargetRole' })

export type TargetRole = z.infer<typeof TargetRoleSchema>

export const TargetStateSchema = z
  .enum(['REGISTERING', 'AVAILABLE', 'UNAVAILABLE'])
  .meta({ ref: 'TargetState' })

export type TargetState = z.infer<typeof TargetStateSchema>

export const TargetHealthReasonSchema = z
  .enum([
    'UNREACHABLE',
    'CONNECTION_FAILED',
    'AUTH_FAILURE',
    'PENDING_PROXY_CAPACITY',
    'INVALID_REPLICATION_STATE',
  ])
  .meta({ ref: 'TargetHealthReason' })

export type TargetHealthReason = z.infer<typeof TargetHealthReasonSchema>

export const TargetHealthSchema = z
  .object({
    State: z
      .intersection(
        TargetStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the connection health lifecycle for the RDS Proxy target. The following is a typical lifecycle example for the states of an RDS Proxy target:</p> <p> <code>registering</code> &gt; <code>unavailable</code> &gt; <code>available</code> &gt; <code>unavailable</code> &gt; <code>available</code> </p>',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        TargetHealthReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the current health <code>State</code> of the RDS Proxy target.',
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
              'A description of the health of the RDS Proxy target. If the <code>State</code> is <code>AVAILABLE</code>, a description is not included.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the connection health of an RDS Proxy target.' })
  .meta({ ref: 'TargetHealth' })

export type TargetHealth = z.infer<typeof TargetHealthSchema>

export const DBProxyTargetSchema = z
  .object({
    TargetArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the RDS DB instance or Aurora DB cluster.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The writer endpoint for the RDS DB instance or Aurora DB cluster.',
          }),
      )
      .exactOptional(),
    TrackedClusterId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The DB cluster identifier when the target represents an Aurora DB cluster. This field is blank when the target represents an RDS DB instance.',
          }),
      )
      .exactOptional(),
    RdsResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier representing the target. It can be the instance identifier for an RDS DB instance, or the cluster identifier for an Aurora DB cluster.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port that the RDS Proxy uses to connect to the target RDS DB instance or Aurora DB cluster.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TargetTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the kind of database, such as an RDS DB instance or an Aurora DB cluster, that the target represents.',
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        TargetRoleSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the target of the proxy can be used for read/write or read-only operations.',
          }),
      )
      .exactOptional(),
    TargetHealth: z
      .intersection(
        TargetHealthSchema,
        z
          .any()
          .meta({
            description: 'Information about the connection health of the RDS Proxy target.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the details for an RDS Proxy target. It represents an RDS DB instance or Aurora DB cluster that the proxy can connect to. One or more targets are associated with an RDS Proxy target group.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargets</code> action.</p>',
  })
  .meta({ ref: 'DBProxyTarget' })

export type DBProxyTarget = z.infer<typeof DBProxyTargetSchema>

export const TargetListSchema = z.array(DBProxyTargetSchema).meta({ ref: 'TargetList' })

export type TargetList = z.infer<typeof TargetListSchema>

export const DescribeDBProxyTargetsResponseSchema = z
  .object({
    Targets: z
      .intersection(
        TargetListSchema,
        z
          .any()
          .meta({
            description:
              'An arbitrary number of <code>DBProxyTarget</code> objects, containing details of the corresponding targets.',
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
  .meta({ ref: 'DescribeDBProxyTargetsResponse' })

export type DescribeDBProxyTargetsResponse = z.infer<typeof DescribeDBProxyTargetsResponseSchema>

export const DBSecurityGroupsSchema = z
  .array(z.intersection(DBSecurityGroupSchema, z.any()))
  .meta({ ref: 'DBSecurityGroups' })

export type DBSecurityGroups = z.infer<typeof DBSecurityGroupsSchema>

export const DBSecurityGroupMessageSchema = z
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
    DBSecurityGroups: z
      .intersection(
        DBSecurityGroupsSchema,
        z.any().meta({ description: 'A list of <code>DBSecurityGroup</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSecurityGroups</code> action.',
  })
  .meta({ ref: 'DBSecurityGroupMessage' })

export type DBSecurityGroupMessage = z.infer<typeof DBSecurityGroupMessageSchema>

export const DBSnapshotAttributeSchema = z
  .object({
    AttributeName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the manual DB snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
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
              '<p>The value or values for the manual DB snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If a value of <code>all</code> is in the list, then the manual DB snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the name and values of a manual DB snapshot attribute</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API.</p>',
  })
  .meta({ ref: 'DBSnapshotAttribute' })

export type DBSnapshotAttribute = z.infer<typeof DBSnapshotAttributeSchema>

export const DBSnapshotAttributeListSchema = z
  .array(z.intersection(DBSnapshotAttributeSchema, z.any()))
  .meta({ ref: 'DBSnapshotAttributeList' })

export type DBSnapshotAttributeList = z.infer<typeof DBSnapshotAttributeListSchema>

export const DBSnapshotAttributesResultSchema = z
  .object({
    DBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the manual DB snapshot that the attributes apply to.',
          }),
      )
      .exactOptional(),
    DBSnapshotAttributes: z
      .intersection(
        DBSnapshotAttributeListSchema,
        z
          .any()
          .meta({ description: 'The list of attributes and values for the manual DB snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the results of a successful call to the <code>DescribeDBSnapshotAttributes</code> API action.</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
  })
  .meta({ ref: 'DBSnapshotAttributesResult' })

export type DBSnapshotAttributesResult = z.infer<typeof DBSnapshotAttributesResultSchema>

export const DescribeDBSnapshotAttributesResultSchema = z
  .object({ DBSnapshotAttributesResult: DBSnapshotAttributesResultSchema.exactOptional() })
  .meta({ ref: 'DescribeDBSnapshotAttributesResult' })

export type DescribeDBSnapshotAttributesResult = z.infer<
  typeof DescribeDBSnapshotAttributesResultSchema
>

export const DBSnapshotListSchema = z
  .array(z.intersection(DBSnapshotSchema, z.any()))
  .meta({ ref: 'DBSnapshotList' })

export type DBSnapshotList = z.infer<typeof DBSnapshotListSchema>

export const DBSnapshotMessageSchema = z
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
    DBSnapshots: z
      .intersection(
        DBSnapshotListSchema,
        z.any().meta({ description: 'A list of <code>DBSnapshot</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSnapshots</code> action.',
  })
  .meta({ ref: 'DBSnapshotMessage' })

export type DBSnapshotMessage = z.infer<typeof DBSnapshotMessageSchema>

export const DBSubnetGroupsSchema = z
  .array(z.intersection(DBSubnetGroupSchema, z.any()))
  .meta({ ref: 'DBSubnetGroups' })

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
        z.any().meta({ description: 'A list of <code>DBSubnetGroup</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeDBSubnetGroups</code> action.',
  })
  .meta({ ref: 'DBSubnetGroupMessage' })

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
              'An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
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
      'Contains the result of a successful invocation of the <code>DescribeEngineDefaultParameters</code> action.',
  })
  .meta({ ref: 'EngineDefaults' })

export type EngineDefaults = z.infer<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = z
  .object({ EngineDefaults: EngineDefaultsSchema.exactOptional() })
  .meta({ ref: 'DescribeEngineDefaultClusterParametersResult' })

export type DescribeEngineDefaultClusterParametersResult = z.infer<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const DescribeEngineDefaultParametersResultSchema = z
  .object({ EngineDefaults: EngineDefaultsSchema.exactOptional() })
  .meta({ ref: 'DescribeEngineDefaultParametersResult' })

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
      'Contains the results of a successful invocation of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEventCategories.html">DescribeEventCategories</a> operation.',
  })
  .meta({ ref: 'EventCategoriesMap' })

export type EventCategoriesMap = z.infer<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = z
  .array(z.intersection(EventCategoriesMapSchema, z.any()))
  .meta({ ref: 'EventCategoriesMapList' })

export type EventCategoriesMapList = z.infer<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = z
  .object({
    EventCategoriesMapList: z
      .intersection(
        EventCategoriesMapListSchema,
        z.any().meta({ description: 'A list of <code>EventCategoriesMap</code> data types.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data returned from the <code>DescribeEventCategories</code> operation.' })
  .meta({ ref: 'EventCategoriesMessage' })

export type EventCategoriesMessage = z.infer<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = z
  .array(z.intersection(EventSubscriptionSchema, z.any()))
  .meta({ ref: 'EventSubscriptionsList' })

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
              'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
  .meta({ description: 'Data returned by the <b>DescribeEventSubscriptions</b> action.' })
  .meta({ ref: 'EventSubscriptionsMessage' })

export type EventSubscriptionsMessage = z.infer<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = z
  .enum([
    'db-instance',
    'db-parameter-group',
    'db-security-group',
    'db-snapshot',
    'db-cluster',
    'db-cluster-snapshot',
    'custom-engine-version',
    'db-proxy',
    'blue-green-deployment',
  ])
  .meta({ ref: 'SourceType' })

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
      'This data type is used as a response element in the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> action.',
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z
  .array(z.intersection(EventSchema, z.any()))
  .meta({ ref: 'EventList' })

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
              'An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z.any().meta({ description: 'A list of <code>Event</code> instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeEvents</code> action.',
  })
  .meta({ ref: 'EventsMessage' })

export type EventsMessage = z.infer<typeof EventsMessageSchema>

export const ExportTasksListSchema = z
  .array(z.intersection(ExportTaskSchema, z.any()))
  .meta({ ref: 'ExportTasksList' })

export type ExportTasksList = z.infer<typeof ExportTasksListSchema>

export const ExportTasksMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token that can be used in a later <code>DescribeExportTasks</code> request. A marker is used for pagination to identify the location to begin output for the next response of <code>DescribeExportTasks</code>.',
          }),
      )
      .exactOptional(),
    ExportTasks: z
      .intersection(
        ExportTasksListSchema,
        z
          .any()
          .meta({
            description: 'Information about an export of a snapshot or cluster to Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExportTasksMessage' })

export type ExportTasksMessage = z.infer<typeof ExportTasksMessageSchema>

export const GlobalClusterListSchema = z
  .array(z.intersection(GlobalClusterSchema, z.any()))
  .meta({ ref: 'GlobalClusterList' })

export type GlobalClusterList = z.infer<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = z
  .object({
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
    GlobalClusters: z
      .intersection(
        GlobalClusterListSchema,
        z.any().meta({ description: 'The list of global clusters returned by this request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GlobalClustersMessage' })

export type GlobalClustersMessage = z.infer<typeof GlobalClustersMessageSchema>

export const OptionsDependedOnSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'OptionsDependedOn' })

export type OptionsDependedOn = z.infer<typeof OptionsDependedOnSchema>

export const OptionsConflictsWithSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'OptionsConflictsWith' })

export type OptionsConflictsWith = z.infer<typeof OptionsConflictsWithSchema>

export const MinimumEngineVersionPerAllowedValueSchema = z
  .object({
    AllowedValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The allowed value for an option setting.' }),
      )
      .exactOptional(),
    MinimumEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The minimum DB engine version required for the allowed value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The minimum DB engine version required for each corresponding allowed value for an option setting.',
  })
  .meta({ ref: 'MinimumEngineVersionPerAllowedValue' })

export type MinimumEngineVersionPerAllowedValue = z.infer<
  typeof MinimumEngineVersionPerAllowedValueSchema
>

export const MinimumEngineVersionPerAllowedValueListSchema = z
  .array(z.intersection(MinimumEngineVersionPerAllowedValueSchema, z.any()))
  .meta({ ref: 'MinimumEngineVersionPerAllowedValueList' })

export type MinimumEngineVersionPerAllowedValueList = z.infer<
  typeof MinimumEngineVersionPerAllowedValueListSchema
>

export const OptionGroupOptionSettingSchema = z
  .object({
    SettingName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the option group option.' }),
      )
      .exactOptional(),
    SettingDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the option group option.' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default value for the option group option.' }),
      )
      .exactOptional(),
    ApplyType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The DB engine specific parameter type for the option group option.',
          }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Indicates the acceptable values for the option group option.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value where true indicates that this option group option can be changed from the default value.',
          }),
      )
      .exactOptional(),
    IsRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value where true indicates that a value must be specified for this option setting of the option group option.',
          }),
      )
      .exactOptional(),
    MinimumEngineVersionPerAllowedValue: z
      .intersection(
        MinimumEngineVersionPerAllowedValueListSchema,
        z
          .any()
          .meta({
            description:
              'The minimum DB engine version required for the corresponding allowed value for this option setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Option group option settings are used to display settings available for each option with their default values and other information. These values are used with the DescribeOptionGroupOptions action.',
  })
  .meta({ ref: 'OptionGroupOptionSetting' })

export type OptionGroupOptionSetting = z.infer<typeof OptionGroupOptionSettingSchema>

export const OptionGroupOptionSettingsListSchema = z
  .array(z.intersection(OptionGroupOptionSettingSchema, z.any()))
  .meta({ ref: 'OptionGroupOptionSettingsList' })

export type OptionGroupOptionSettingsList = z.infer<typeof OptionGroupOptionSettingsListSchema>

export const OptionVersionSchema = z
  .object({
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the option.' }))
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the version is the default version of the option, and otherwise false.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The version for an option. Option group option versions are returned by the <code>DescribeOptionGroupOptions</code> action.',
  })
  .meta({ ref: 'OptionVersion' })

export type OptionVersion = z.infer<typeof OptionVersionSchema>

export const OptionGroupOptionVersionsListSchema = z
  .array(z.intersection(OptionVersionSchema, z.any()))
  .meta({ ref: 'OptionGroupOptionVersionsList' })

export type OptionGroupOptionVersionsList = z.infer<typeof OptionGroupOptionVersionsListSchema>

export const OptionGroupOptionSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the option.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the option.' }))
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the engine that this option can be applied to.' }),
      )
      .exactOptional(),
    MajorEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Indicates the major engine version that the option is available for.',
          }),
      )
      .exactOptional(),
    MinimumRequiredMinorEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The minimum required engine version for the option to be applied.',
          }),
      )
      .exactOptional(),
    PortRequired: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the option requires a port.' }),
      )
      .exactOptional(),
    DefaultPort: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If the option requires a port, specifies the default port for the option.',
          }),
      )
      .exactOptional(),
    OptionsDependedOn: z
      .intersection(
        OptionsDependedOnSchema,
        z.any().meta({ description: 'The options that are prerequisites for this option.' }),
      )
      .exactOptional(),
    OptionsConflictsWith: z
      .intersection(
        OptionsConflictsWithSchema,
        z.any().meta({ description: 'The options that conflict with this option.' }),
      )
      .exactOptional(),
    Persistent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Persistent options can't be removed from an option group while DB instances are associated with the option group. If you disassociate all DB instances from the option group, your can remove the persistent option from the option group.",
          }),
      )
      .exactOptional(),
    Permanent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Permanent options can never be removed from an option group. An option group containing a permanent option can't be removed from a DB instance.",
          }),
      )
      .exactOptional(),
    RequiresAutoMinorEngineVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If true, you must enable the Auto Minor Version Upgrade setting for your DB instance before you can use this option. You can enable Auto Minor Version Upgrade when you first create your DB instance, or by modifying your DB instance later.',
          }),
      )
      .exactOptional(),
    VpcOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If true, you can only use this option with a DB instance that is in a VPC.',
          }),
      )
      .exactOptional(),
    SupportsOptionVersionDowngrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If true, you can change the option to an earlier version of the option. This only applies to options that have different versions available.',
          }),
      )
      .exactOptional(),
    OptionGroupOptionSettings: z
      .intersection(
        OptionGroupOptionSettingsListSchema,
        z
          .any()
          .meta({
            description:
              'The option settings that are available (and the default value) for each option in an option group.',
          }),
      )
      .exactOptional(),
    OptionGroupOptionVersions: z
      .intersection(
        OptionGroupOptionVersionsListSchema,
        z.any().meta({ description: 'The versions that are available for the option.' }),
      )
      .exactOptional(),
    CopyableCrossAccount: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the option can be copied across Amazon Web Services accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Available option.' })
  .meta({ ref: 'OptionGroupOption' })

export type OptionGroupOption = z.infer<typeof OptionGroupOptionSchema>

export const OptionGroupOptionsListSchema = z
  .array(z.intersection(OptionGroupOptionSchema, z.any()))
  .meta({ description: 'List of available option group options.' })
  .meta({ ref: 'OptionGroupOptionsList' })

export type OptionGroupOptionsList = z.infer<typeof OptionGroupOptionsListSchema>

export const OptionGroupOptionsMessageSchema = z
  .object({
    OptionGroupOptions: OptionGroupOptionsListSchema.exactOptional(),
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'OptionGroupOptionsMessage' })

export type OptionGroupOptionsMessage = z.infer<typeof OptionGroupOptionsMessageSchema>

export const OptionGroupsListSchema = z
  .array(z.intersection(OptionGroupSchema, z.any()))
  .meta({ ref: 'OptionGroupsList' })

export type OptionGroupsList = z.infer<typeof OptionGroupsListSchema>

export const OptionGroupsSchema = z
  .object({
    OptionGroupsList: z
      .intersection(OptionGroupsListSchema, z.any().meta({ description: 'List of option groups.' }))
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
  .meta({ description: 'List of option groups.' })
  .meta({ ref: 'OptionGroups' })

export type OptionGroups = z.infer<typeof OptionGroupsSchema>

export const AvailabilityZoneListSchema = z
  .array(z.intersection(AvailabilityZoneSchema, z.any()))
  .meta({ ref: 'AvailabilityZoneList' })

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const AvailableProcessorFeatureSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.',
          }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The default value for the processor feature of the DB instance class.',
          }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The allowed values for the processor feature of the DB instance class.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the available processor feature information for the DB instance class of a DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  })
  .meta({ ref: 'AvailableProcessorFeature' })

export type AvailableProcessorFeature = z.infer<typeof AvailableProcessorFeatureSchema>

export const AvailableProcessorFeatureListSchema = z
  .array(z.intersection(AvailableProcessorFeatureSchema, z.any()))
  .meta({ ref: 'AvailableProcessorFeatureList' })

export type AvailableProcessorFeatureList = z.infer<typeof AvailableProcessorFeatureListSchema>

export const ActivityStreamModeListSchema = z
  .array(StringSchema)
  .meta({ ref: 'ActivityStreamModeList' })

export type ActivityStreamModeList = z.infer<typeof ActivityStreamModeListSchema>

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
    AvailabilityZoneGroup: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone group for a DB instance.' }),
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
        z.any().meta({ description: 'Indicates whether a DB instance can have a read replica.' }),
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
        z
          .any()
          .meta({
            description: 'True if a DB instance supports Performance Insights, otherwise false.',
          }),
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
    AvailableProcessorFeatures: z
      .intersection(
        AvailableProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the available processor features for the DB instance class of a DB instance.',
          }),
      )
      .exactOptional(),
    SupportedEngineModes: z
      .intersection(
        EngineModeListSchema,
        z.any().meta({ description: 'A list of the supported DB engine modes.' }),
      )
      .exactOptional(),
    SupportsStorageAutoscaling: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Whether Amazon RDS can automatically scale storage for DB instances that use the specified DB instance class.',
          }),
      )
      .exactOptional(),
    SupportsKerberosAuthentication: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'Whether a DB instance supports Kerberos Authentication.' }),
      )
      .exactOptional(),
    OutpostCapable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether a DB instance supports RDS on Outposts.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    SupportedActivityStreamModes: z
      .intersection(
        ActivityStreamModeListSchema,
        z
          .any()
          .meta({
            description:
              "The list of supported modes for Database Activity Streams. Aurora PostgreSQL returns the value <code>[sync, async]</code>. Aurora MySQL and RDS for Oracle return <code>[async]</code> only. If Database Activity Streams isn't supported, the return value is an empty list.",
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
              'A value that indicates whether you can use Aurora global databases with a specific combination of other DB engine attributes.',
          }),
      )
      .exactOptional(),
    SupportsClusters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether DB instances can be configured as a Multi-AZ DB cluster.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ deployments with two readable standby DB instances</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    SupportedNetworkTypes: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network types supported by the DB instance (<code>IPV4</code> or <code>DUAL</code>).</p> <p>A DB instance can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    SupportsStorageThroughput: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether a DB instance supports storage throughput.' }),
      )
      .exactOptional(),
    MinStorageThroughputPerDbInstance: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Minimum storage throughput for a DB instance.' }),
      )
      .exactOptional(),
    MaxStorageThroughputPerDbInstance: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Maximum storage throughput for a DB instance.' }),
      )
      .exactOptional(),
    MinStorageThroughputPerIops: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description: 'Minimum storage throughput to provisioned IOPS ratio for a DB instance.',
          }),
      )
      .exactOptional(),
    MaxStorageThroughputPerIops: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description: 'Maximum storage throughput to provisioned IOPS ratio for a DB instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains a list of available options for a DB instance.</p> <p>This data type is used as a response element in the <code>DescribeOrderableDBInstanceOptions</code> action.</p>',
  })
  .meta({ ref: 'OrderableDBInstanceOption' })

export type OrderableDBInstanceOption = z.infer<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = z
  .array(z.intersection(OrderableDBInstanceOptionSchema, z.any()))
  .meta({ ref: 'OrderableDBInstanceOptionsList' })

export type OrderableDBInstanceOptionsList = z.infer<typeof OrderableDBInstanceOptionsListSchema>

export const OrderableDBInstanceOptionsMessageSchema = z
  .object({
    OrderableDBInstanceOptions: z
      .intersection(
        OrderableDBInstanceOptionsListSchema,
        z
          .any()
          .meta({
            description:
              'An <code>OrderableDBInstanceOption</code> structure containing information about orderable options for the DB instance.',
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
              'An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeOrderableDBInstanceOptions</code> action.',
  })
  .meta({ ref: 'OrderableDBInstanceOptionsMessage' })

export type OrderableDBInstanceOptionsMessage = z.infer<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = z
  .array(z.intersection(ResourcePendingMaintenanceActionsSchema, z.any()))
  .meta({ ref: 'PendingMaintenanceActions' })

export type PendingMaintenanceActions = z.infer<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = z
  .object({
    PendingMaintenanceActions: z
      .intersection(
        PendingMaintenanceActionsSchema,
        z
          .any()
          .meta({ description: 'A list of the pending maintenance actions for the resource.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data returned from the <b>DescribePendingMaintenanceActions</b> action.' })
  .meta({ ref: 'PendingMaintenanceActionsMessage' })

export type PendingMaintenanceActionsMessage = z.infer<
  typeof PendingMaintenanceActionsMessageSchema
>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

export type Double = z.infer<typeof DoubleSchema>

export const RecurringChargeSchema = z
  .object({
    RecurringChargeAmount: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The amount of the recurring charge.' }),
      )
      .exactOptional(),
    RecurringChargeFrequency: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The frequency of the recurring charge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>DescribeReservedDBInstancesOfferings</code> actions.',
  })
  .meta({ ref: 'RecurringCharge' })

export type RecurringCharge = z.infer<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = z
  .array(z.intersection(RecurringChargeSchema, z.any()))
  .meta({ ref: 'RecurringChargeList' })

export type RecurringChargeList = z.infer<typeof RecurringChargeListSchema>

export const ReservedDBInstanceSchema = z
  .object({
    ReservedDBInstanceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the reservation.' }),
      )
      .exactOptional(),
    ReservedDBInstancesOfferingId: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering identifier.' }))
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DB instance class for the reserved DB instance.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time the reservation started.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the reservation in seconds.' }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The fixed price charged for this reserved DB instance.' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The hourly price charged for this reserved DB instance.' }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The currency code for the reserved DB instance.' }),
      )
      .exactOptional(),
    DBInstanceCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of reserved DB instances.' }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the reserved DB instance.' }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The offering type of this reserved DB instance.' }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates if the reservation applies to Multi-AZ deployments.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The state of the reserved DB instance.' }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({ description: 'The recurring price charged to run this reserved DB instance.' }),
      )
      .exactOptional(),
    ReservedDBInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the reserved DB instance.' }),
      )
      .exactOptional(),
    LeaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the lease associated with the reserved DB instance.</p> <note> <p>Amazon Web Services Support might request the lease ID for an issue related to a reserved DB instance.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>PurchaseReservedDBInstancesOffering</code> actions.',
  })
  .meta({ ref: 'ReservedDBInstance' })

export type ReservedDBInstance = z.infer<typeof ReservedDBInstanceSchema>

export const ReservedDBInstanceListSchema = z
  .array(z.intersection(ReservedDBInstanceSchema, z.any()))
  .meta({ ref: 'ReservedDBInstanceList' })

export type ReservedDBInstanceList = z.infer<typeof ReservedDBInstanceListSchema>

export const ReservedDBInstanceMessageSchema = z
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
    ReservedDBInstances: z
      .intersection(
        ReservedDBInstanceListSchema,
        z.any().meta({ description: 'A list of reserved DB instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeReservedDBInstances</code> action.',
  })
  .meta({ ref: 'ReservedDBInstanceMessage' })

export type ReservedDBInstanceMessage = z.infer<typeof ReservedDBInstanceMessageSchema>

export const ReservedDBInstanceNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'ReservedDBInstanceNotFoundFault' })

export type ReservedDBInstanceNotFoundFault = z.infer<typeof ReservedDBInstanceNotFoundFaultSchema>

export const ReservedDBInstancesOfferingSchema = z
  .object({
    ReservedDBInstancesOfferingId: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering identifier.' }))
      .exactOptional(),
    DBInstanceClass: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DB instance class for the reserved DB instance.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the offering in seconds.' }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The fixed price charged for this offering.' }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The hourly price charged for this offering.' }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The currency code for the reserved DB instance offering.' }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database engine used by the offering.' }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering type.' }))
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates if the offering applies to Multi-AZ deployments.' }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({ description: 'The recurring price charged to run this reserved DB instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element in the <code>DescribeReservedDBInstancesOfferings</code> action.',
  })
  .meta({ ref: 'ReservedDBInstancesOffering' })

export type ReservedDBInstancesOffering = z.infer<typeof ReservedDBInstancesOfferingSchema>

export const ReservedDBInstancesOfferingListSchema = z
  .array(z.intersection(ReservedDBInstancesOfferingSchema, z.any()))
  .meta({ ref: 'ReservedDBInstancesOfferingList' })

export type ReservedDBInstancesOfferingList = z.infer<typeof ReservedDBInstancesOfferingListSchema>

export const ReservedDBInstancesOfferingMessageSchema = z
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
    ReservedDBInstancesOfferings: z
      .intersection(
        ReservedDBInstancesOfferingListSchema,
        z.any().meta({ description: 'A list of reserved DB instance offerings.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeReservedDBInstancesOfferings</code> action.',
  })
  .meta({ ref: 'ReservedDBInstancesOfferingMessage' })

export type ReservedDBInstancesOfferingMessage = z.infer<
  typeof ReservedDBInstancesOfferingMessageSchema
>

export const ReservedDBInstancesOfferingNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'ReservedDBInstancesOfferingNotFoundFault' })

export type ReservedDBInstancesOfferingNotFoundFault = z.infer<
  typeof ReservedDBInstancesOfferingNotFoundFaultSchema
>

export const SourceRegionSchema = z
  .object({
    RegionName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the source Amazon Web Services Region.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The endpoint for the source Amazon Web Services Region endpoint.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the source Amazon Web Services Region.' }),
      )
      .exactOptional(),
    SupportsDBInstanceAutomatedBackupsReplication: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the source Amazon Web Services Region supports replicating automated backups to the current Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an Amazon Web Services Region name as the result of a successful call to the <code>DescribeSourceRegions</code> action.',
  })
  .meta({ ref: 'SourceRegion' })

export type SourceRegion = z.infer<typeof SourceRegionSchema>

export const SourceRegionListSchema = z
  .array(z.intersection(SourceRegionSchema, z.any()))
  .meta({ ref: 'SourceRegionList' })

export type SourceRegionList = z.infer<typeof SourceRegionListSchema>

export const SourceRegionMessageSchema = z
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
    SourceRegions: z
      .intersection(
        SourceRegionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>SourceRegion</code> instances that contains each source Amazon Web Services Region that the current Amazon Web Services Region can get a read replica or a DB snapshot from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>DescribeSourceRegions</code> action.',
  })
  .meta({ ref: 'SourceRegionMessage' })

export type SourceRegionMessage = z.infer<typeof SourceRegionMessageSchema>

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
  .meta({ ref: 'Range' })

export type Range = z.infer<typeof RangeSchema>

export const RangeListSchema = z
  .array(z.intersection(RangeSchema, z.any()))
  .meta({ ref: 'RangeList' })

export type RangeList = z.infer<typeof RangeListSchema>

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
  .meta({ ref: 'DoubleRange' })

export type DoubleRange = z.infer<typeof DoubleRangeSchema>

export const DoubleRangeListSchema = z
  .array(z.intersection(DoubleRangeSchema, z.any()))
  .meta({ ref: 'DoubleRangeList' })

export type DoubleRangeList = z.infer<typeof DoubleRangeListSchema>

export const ValidStorageOptionsSchema = z
  .object({
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The valid storage types for your DB instance. For example: gp2, gp3, io1.',
          }),
      )
      .exactOptional(),
    StorageSize: z
      .intersection(
        RangeListSchema,
        z
          .any()
          .meta({
            description:
              'The valid range of storage in gibibytes (GiB). For example, 100 to 16,384.',
          }),
      )
      .exactOptional(),
    ProvisionedIops: z
      .intersection(
        RangeListSchema,
        z
          .any()
          .meta({ description: 'The valid range of provisioned IOPS. For example, 1000-256,000.' }),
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
    SupportsStorageAutoscaling: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether or not Amazon RDS can automatically scale storage for DB instances that use the new instance class.',
          }),
      )
      .exactOptional(),
    ProvisionedStorageThroughput: z
      .intersection(
        RangeListSchema,
        z
          .any()
          .meta({
            description:
              'The valid range of provisioned storage throughput. For example, 500-4,000 mebibytes per second (MiBps).',
          }),
      )
      .exactOptional(),
    StorageThroughputToIopsRatio: z
      .intersection(
        DoubleRangeListSchema,
        z
          .any()
          .meta({
            description:
              'The valid range of storage throughput to provisioned IOPS ratios. For example, 0-0.25.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action.',
  })
  .meta({ ref: 'ValidStorageOptions' })

export type ValidStorageOptions = z.infer<typeof ValidStorageOptionsSchema>

export const ValidStorageOptionsListSchema = z
  .array(z.intersection(ValidStorageOptionsSchema, z.any()))
  .meta({ ref: 'ValidStorageOptionsList' })

export type ValidStorageOptionsList = z.infer<typeof ValidStorageOptionsListSchema>

export const ValidDBInstanceModificationsMessageSchema = z
  .object({
    Storage: z
      .intersection(
        ValidStorageOptionsListSchema,
        z.any().meta({ description: 'Valid storage options for your DB instance.' }),
      )
      .exactOptional(),
    ValidProcessorFeatures: z
      .intersection(
        AvailableProcessorFeatureListSchema,
        z.any().meta({ description: 'Valid processor features for your DB instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action. You can use this information when you call <code>ModifyDBInstance</code>.',
  })
  .meta({ ref: 'ValidDBInstanceModificationsMessage' })

export type ValidDBInstanceModificationsMessage = z.infer<
  typeof ValidDBInstanceModificationsMessageSchema
>

export const DescribeValidDBInstanceModificationsResultSchema = z
  .object({
    ValidDBInstanceModificationsMessage: ValidDBInstanceModificationsMessageSchema.exactOptional(),
  })
  .meta({ ref: 'DescribeValidDBInstanceModificationsResult' })

export type DescribeValidDBInstanceModificationsResult = z.infer<
  typeof DescribeValidDBInstanceModificationsResultSchema
>

export const DownloadDBLogFilePortionDetailsSchema = z
  .object({
    LogFileData: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Entries from the specified log file.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token that can be used in a later <code>DownloadDBLogFilePortion</code> request.',
          }),
      )
      .exactOptional(),
    AdditionalDataPending: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value that if true, indicates there is more data to be downloaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This data type is used as a response element to <code>DownloadDBLogFilePortion</code>.',
  })
  .meta({ ref: 'DownloadDBLogFilePortionDetails' })

export type DownloadDBLogFilePortionDetails = z.infer<typeof DownloadDBLogFilePortionDetailsSchema>

export const DBLogFileNotFoundFaultSchema = z.any().meta({ ref: 'DBLogFileNotFoundFault' })

export type DBLogFileNotFoundFault = z.infer<typeof DBLogFileNotFoundFaultSchema>

export const FailoverDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'FailoverDBClusterResult' })

export type FailoverDBClusterResult = z.infer<typeof FailoverDBClusterResultSchema>

export const FailoverGlobalClusterResultSchema = z
  .object({ GlobalCluster: GlobalClusterSchema.exactOptional() })
  .meta({ ref: 'FailoverGlobalClusterResult' })

export type FailoverGlobalClusterResult = z.infer<typeof FailoverGlobalClusterResultSchema>

export const TagListMessageSchema = z
  .object({
    TagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'List of tags returned by the <code>ListTagsForResource</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'TagListMessage' })

export type TagListMessage = z.infer<typeof TagListMessageSchema>

export const ModifyActivityStreamResponseSchema = z
  .object({
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services KMS key identifier for encryption of messages in the database activity stream.',
          }),
      )
      .exactOptional(),
    KinesisStreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Kinesis data stream to be used for the database activity stream.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ActivityStreamStatusSchema,
        z
          .any()
          .meta({ description: 'The status of the modification to the database activity stream.' }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ActivityStreamModeSchema,
        z.any().meta({ description: 'The mode of the database activity stream.' }),
      )
      .exactOptional(),
    EngineNativeAuditFieldsIncluded: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether engine-native audit fields are included in the database activity stream.',
          }),
      )
      .exactOptional(),
    PolicyStatus: z
      .intersection(
        ActivityStreamPolicyStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the modification to the policy state of the database activity stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyActivityStreamResponse' })

export type ModifyActivityStreamResponse = z.infer<typeof ModifyActivityStreamResponseSchema>

export const ModifyCertificatesResultSchema = z
  .object({ Certificate: CertificateSchema.exactOptional() })
  .meta({ ref: 'ModifyCertificatesResult' })

export type ModifyCertificatesResult = z.infer<typeof ModifyCertificatesResultSchema>

export const DBClusterCapacityInfoSchema = z
  .object({
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
          }),
      )
      .exactOptional(),
    PendingCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'A value that specifies the capacity that the DB cluster scales to next.',
          }),
      )
      .exactOptional(),
    CurrentCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The current capacity of the DB cluster.' }),
      )
      .exactOptional(),
    SecondsBeforeTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds before a call to <code>ModifyCurrentDBClusterCapacity</code> times out.',
          }),
      )
      .exactOptional(),
    TimeoutAction: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timeout action of a call to <code>ModifyCurrentDBClusterCapacity</code>, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DBClusterCapacityInfo' })

export type DBClusterCapacityInfo = z.infer<typeof DBClusterCapacityInfoSchema>

export const InvalidDBClusterCapacityFaultSchema = z
  .any()
  .meta({ ref: 'InvalidDBClusterCapacityFault' })

export type InvalidDBClusterCapacityFault = z.infer<typeof InvalidDBClusterCapacityFaultSchema>

export const ModifyDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'ModifyDBClusterResult' })

export type ModifyDBClusterResult = z.infer<typeof ModifyDBClusterResultSchema>

export const StorageTypeNotAvailableFaultSchema = z
  .any()
  .meta({ ref: 'StorageTypeNotAvailableFault' })

export type StorageTypeNotAvailableFault = z.infer<typeof StorageTypeNotAvailableFaultSchema>

export const DBClusterParameterGroupNameMessageSchema = z
  .object({
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DBClusterParameterGroupNameMessage' })

export type DBClusterParameterGroupNameMessage = z.infer<
  typeof DBClusterParameterGroupNameMessageSchema
>

export const ModifyDBClusterSnapshotAttributeResultSchema = z
  .object({
    DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema.exactOptional(),
  })
  .meta({ ref: 'ModifyDBClusterSnapshotAttributeResult' })

export type ModifyDBClusterSnapshotAttributeResult = z.infer<
  typeof ModifyDBClusterSnapshotAttributeResultSchema
>

export const SharedSnapshotQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'SharedSnapshotQuotaExceededFault' })

export type SharedSnapshotQuotaExceededFault = z.infer<
  typeof SharedSnapshotQuotaExceededFaultSchema
>

export const ModifyDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'ModifyDBInstanceResult' })

export type ModifyDBInstanceResult = z.infer<typeof ModifyDBInstanceResultSchema>

export const DBUpgradeDependencyFailureFaultSchema = z
  .any()
  .meta({ ref: 'DBUpgradeDependencyFailureFault' })

export type DBUpgradeDependencyFailureFault = z.infer<typeof DBUpgradeDependencyFailureFaultSchema>

export const DBParameterGroupNameMessageSchema = z
  .object({
    DBParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of a successful invocation of the <code>ModifyDBParameterGroup</code> or <code>ResetDBParameterGroup</code> action.',
  })
  .meta({ ref: 'DBParameterGroupNameMessage' })

export type DBParameterGroupNameMessage = z.infer<typeof DBParameterGroupNameMessageSchema>

export const ModifyDBProxyResponseSchema = z
  .object({
    DBProxy: z
      .intersection(
        DBProxySchema,
        z
          .any()
          .meta({
            description:
              'The <code>DBProxy</code> object representing the new settings for the proxy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyResponse' })

export type ModifyDBProxyResponse = z.infer<typeof ModifyDBProxyResponseSchema>

export const ModifyDBProxyEndpointResponseSchema = z
  .object({
    DBProxyEndpoint: z
      .intersection(
        DBProxyEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DBProxyEndpoint</code> object representing the new settings for the DB proxy endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyEndpointResponse' })

export type ModifyDBProxyEndpointResponse = z.infer<typeof ModifyDBProxyEndpointResponseSchema>

export const ModifyDBProxyTargetGroupResponseSchema = z
  .object({
    DBProxyTargetGroup: z
      .intersection(
        DBProxyTargetGroupSchema,
        z.any().meta({ description: 'The settings of the modified <code>DBProxyTarget</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyTargetGroupResponse' })

export type ModifyDBProxyTargetGroupResponse = z.infer<
  typeof ModifyDBProxyTargetGroupResponseSchema
>

export const ModifyDBSnapshotResultSchema = z
  .object({ DBSnapshot: DBSnapshotSchema.exactOptional() })
  .meta({ ref: 'ModifyDBSnapshotResult' })

export type ModifyDBSnapshotResult = z.infer<typeof ModifyDBSnapshotResultSchema>

export const ModifyDBSnapshotAttributeResultSchema = z
  .object({ DBSnapshotAttributesResult: DBSnapshotAttributesResultSchema.exactOptional() })
  .meta({ ref: 'ModifyDBSnapshotAttributeResult' })

export type ModifyDBSnapshotAttributeResult = z.infer<typeof ModifyDBSnapshotAttributeResultSchema>

export const ModifyDBSubnetGroupResultSchema = z
  .object({ DBSubnetGroup: DBSubnetGroupSchema.exactOptional() })
  .meta({ ref: 'ModifyDBSubnetGroupResult' })

export type ModifyDBSubnetGroupResult = z.infer<typeof ModifyDBSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = z.any().meta({ ref: 'SubnetAlreadyInUse' })

export type SubnetAlreadyInUse = z.infer<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = z
  .object({ EventSubscription: EventSubscriptionSchema.exactOptional() })
  .meta({ ref: 'ModifyEventSubscriptionResult' })

export type ModifyEventSubscriptionResult = z.infer<typeof ModifyEventSubscriptionResultSchema>

export const ModifyGlobalClusterResultSchema = z
  .object({ GlobalCluster: GlobalClusterSchema.exactOptional() })
  .meta({ ref: 'ModifyGlobalClusterResult' })

export type ModifyGlobalClusterResult = z.infer<typeof ModifyGlobalClusterResultSchema>

export const ModifyOptionGroupResultSchema = z
  .object({ OptionGroup: OptionGroupSchema.exactOptional() })
  .meta({ ref: 'ModifyOptionGroupResult' })

export type ModifyOptionGroupResult = z.infer<typeof ModifyOptionGroupResultSchema>

export const DBSecurityGroupNameListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'DBSecurityGroupNameList' })

export type DBSecurityGroupNameList = z.infer<typeof DBSecurityGroupNameListSchema>

export const VpcSecurityGroupIdListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'VpcSecurityGroupIdList' })

export type VpcSecurityGroupIdList = z.infer<typeof VpcSecurityGroupIdListSchema>

export const OptionSettingsListSchema = z
  .array(z.intersection(OptionSettingSchema, z.any()))
  .meta({ ref: 'OptionSettingsList' })

export type OptionSettingsList = z.infer<typeof OptionSettingsListSchema>

export const OptionConfigurationSchema = z
  .object({
    OptionName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The configuration of options to include in a group.' }),
    ),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The optional port for the option.' }),
      )
      .exactOptional(),
    OptionVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The version for the option.' }))
      .exactOptional(),
    DBSecurityGroupMemberships: z
      .intersection(
        DBSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description: 'A list of DBSecurityGroupMembership name strings used for this option.',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupMemberships: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'A list of VpcSecurityGroupMembership name strings used for this option.',
          }),
      )
      .exactOptional(),
    OptionSettings: z
      .intersection(
        OptionSettingsListSchema,
        z.any().meta({ description: 'The option settings to include in an option group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of all available options' })
  .meta({ ref: 'OptionConfiguration' })

export type OptionConfiguration = z.infer<typeof OptionConfigurationSchema>

export const PromoteReadReplicaResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'PromoteReadReplicaResult' })

export type PromoteReadReplicaResult = z.infer<typeof PromoteReadReplicaResultSchema>

export const PromoteReadReplicaDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'PromoteReadReplicaDBClusterResult' })

export type PromoteReadReplicaDBClusterResult = z.infer<
  typeof PromoteReadReplicaDBClusterResultSchema
>

export const PurchaseReservedDBInstancesOfferingResultSchema = z
  .object({ ReservedDBInstance: ReservedDBInstanceSchema.exactOptional() })
  .meta({ ref: 'PurchaseReservedDBInstancesOfferingResult' })

export type PurchaseReservedDBInstancesOfferingResult = z.infer<
  typeof PurchaseReservedDBInstancesOfferingResultSchema
>

export const ReservedDBInstanceAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'ReservedDBInstanceAlreadyExistsFault' })

export type ReservedDBInstanceAlreadyExistsFault = z.infer<
  typeof ReservedDBInstanceAlreadyExistsFaultSchema
>

export const ReservedDBInstanceQuotaExceededFaultSchema = z
  .any()
  .meta({ ref: 'ReservedDBInstanceQuotaExceededFault' })

export type ReservedDBInstanceQuotaExceededFault = z.infer<
  typeof ReservedDBInstanceQuotaExceededFaultSchema
>

export const RebootDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'RebootDBClusterResult' })

export type RebootDBClusterResult = z.infer<typeof RebootDBClusterResultSchema>

export const RebootDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'RebootDBInstanceResult' })

export type RebootDBInstanceResult = z.infer<typeof RebootDBInstanceResultSchema>

export const RegisterDBProxyTargetsResponseSchema = z
  .object({
    DBProxyTargets: z
      .intersection(
        TargetListSchema,
        z
          .any()
          .meta({
            description:
              'One or more <code>DBProxyTarget</code> objects that are created when you register targets with a target group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RegisterDBProxyTargetsResponse' })

export type RegisterDBProxyTargetsResponse = z.infer<typeof RegisterDBProxyTargetsResponseSchema>

export const DBProxyTargetAlreadyRegisteredFaultSchema = z
  .any()
  .meta({ ref: 'DBProxyTargetAlreadyRegisteredFault' })

export type DBProxyTargetAlreadyRegisteredFault = z.infer<
  typeof DBProxyTargetAlreadyRegisteredFaultSchema
>

export const InsufficientAvailableIPsInSubnetFaultSchema = z
  .any()
  .meta({ ref: 'InsufficientAvailableIPsInSubnetFault' })

export type InsufficientAvailableIPsInSubnetFault = z.infer<
  typeof InsufficientAvailableIPsInSubnetFaultSchema
>

export const RemoveFromGlobalClusterResultSchema = z
  .object({ GlobalCluster: GlobalClusterSchema.exactOptional() })
  .meta({ ref: 'RemoveFromGlobalClusterResult' })

export type RemoveFromGlobalClusterResult = z.infer<typeof RemoveFromGlobalClusterResultSchema>

export const DBClusterRoleNotFoundFaultSchema = z.any().meta({ ref: 'DBClusterRoleNotFoundFault' })

export type DBClusterRoleNotFoundFault = z.infer<typeof DBClusterRoleNotFoundFaultSchema>

export const DBInstanceRoleNotFoundFaultSchema = z
  .any()
  .meta({ ref: 'DBInstanceRoleNotFoundFault' })

export type DBInstanceRoleNotFoundFault = z.infer<typeof DBInstanceRoleNotFoundFaultSchema>

export const RemoveSourceIdentifierFromSubscriptionResultSchema = z
  .object({ EventSubscription: EventSubscriptionSchema.exactOptional() })
  .meta({ ref: 'RemoveSourceIdentifierFromSubscriptionResult' })

export type RemoveSourceIdentifierFromSubscriptionResult = z.infer<
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema
>

export const RestoreDBClusterFromS3ResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'RestoreDBClusterFromS3Result' })

export type RestoreDBClusterFromS3Result = z.infer<typeof RestoreDBClusterFromS3ResultSchema>

export const InvalidS3BucketFaultSchema = z.any().meta({ ref: 'InvalidS3BucketFault' })

export type InvalidS3BucketFault = z.infer<typeof InvalidS3BucketFaultSchema>

export const RestoreDBClusterFromSnapshotResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'RestoreDBClusterFromSnapshotResult' })

export type RestoreDBClusterFromSnapshotResult = z.infer<
  typeof RestoreDBClusterFromSnapshotResultSchema
>

export const InsufficientDBClusterCapacityFaultSchema = z
  .any()
  .meta({ ref: 'InsufficientDBClusterCapacityFault' })

export type InsufficientDBClusterCapacityFault = z.infer<
  typeof InsufficientDBClusterCapacityFaultSchema
>

export const InvalidRestoreFaultSchema = z.any().meta({ ref: 'InvalidRestoreFault' })

export type InvalidRestoreFault = z.infer<typeof InvalidRestoreFaultSchema>

export const RestoreDBClusterToPointInTimeResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'RestoreDBClusterToPointInTimeResult' })

export type RestoreDBClusterToPointInTimeResult = z.infer<
  typeof RestoreDBClusterToPointInTimeResultSchema
>

export const RestoreDBInstanceFromDBSnapshotResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'RestoreDBInstanceFromDBSnapshotResult' })

export type RestoreDBInstanceFromDBSnapshotResult = z.infer<
  typeof RestoreDBInstanceFromDBSnapshotResultSchema
>

export const RestoreDBInstanceFromS3ResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'RestoreDBInstanceFromS3Result' })

export type RestoreDBInstanceFromS3Result = z.infer<typeof RestoreDBInstanceFromS3ResultSchema>

export const RestoreDBInstanceToPointInTimeResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'RestoreDBInstanceToPointInTimeResult' })

export type RestoreDBInstanceToPointInTimeResult = z.infer<
  typeof RestoreDBInstanceToPointInTimeResultSchema
>

export const PointInTimeRestoreNotEnabledFaultSchema = z
  .any()
  .meta({ ref: 'PointInTimeRestoreNotEnabledFault' })

export type PointInTimeRestoreNotEnabledFault = z.infer<
  typeof PointInTimeRestoreNotEnabledFaultSchema
>

export const RevokeDBSecurityGroupIngressResultSchema = z
  .object({ DBSecurityGroup: DBSecurityGroupSchema.exactOptional() })
  .meta({ ref: 'RevokeDBSecurityGroupIngressResult' })

export type RevokeDBSecurityGroupIngressResult = z.infer<
  typeof RevokeDBSecurityGroupIngressResultSchema
>

export const StartActivityStreamResponseSchema = z
  .object({
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services KMS key identifier for encryption of messages in the database activity stream.',
          }),
      )
      .exactOptional(),
    KinesisStreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Kinesis data stream to be used for the database activity stream.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ActivityStreamStatusSchema,
        z.any().meta({ description: 'The status of the database activity stream.' }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ActivityStreamModeSchema,
        z.any().meta({ description: 'The mode of the database activity stream.' }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the database activity stream will start as soon as possible, regardless of the maintenance window for the database.',
          }),
      )
      .exactOptional(),
    EngineNativeAuditFieldsIncluded: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether engine-native audit fields are included in the database activity stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartActivityStreamResponse' })

export type StartActivityStreamResponse = z.infer<typeof StartActivityStreamResponseSchema>

export const StartDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'StartDBClusterResult' })

export type StartDBClusterResult = z.infer<typeof StartDBClusterResultSchema>

export const StartDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'StartDBInstanceResult' })

export type StartDBInstanceResult = z.infer<typeof StartDBInstanceResultSchema>

export const StartDBInstanceAutomatedBackupsReplicationResultSchema = z
  .object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema.exactOptional() })
  .meta({ ref: 'StartDBInstanceAutomatedBackupsReplicationResult' })

export type StartDBInstanceAutomatedBackupsReplicationResult = z.infer<
  typeof StartDBInstanceAutomatedBackupsReplicationResultSchema
>

export const ExportTaskAlreadyExistsFaultSchema = z
  .any()
  .meta({ ref: 'ExportTaskAlreadyExistsFault' })

export type ExportTaskAlreadyExistsFault = z.infer<typeof ExportTaskAlreadyExistsFaultSchema>

export const IamRoleNotFoundFaultSchema = z.any().meta({ ref: 'IamRoleNotFoundFault' })

export type IamRoleNotFoundFault = z.infer<typeof IamRoleNotFoundFaultSchema>

export const IamRoleMissingPermissionsFaultSchema = z
  .any()
  .meta({ ref: 'IamRoleMissingPermissionsFault' })

export type IamRoleMissingPermissionsFault = z.infer<typeof IamRoleMissingPermissionsFaultSchema>

export const InvalidExportOnlyFaultSchema = z.any().meta({ ref: 'InvalidExportOnlyFault' })

export type InvalidExportOnlyFault = z.infer<typeof InvalidExportOnlyFaultSchema>

export const InvalidExportSourceStateFaultSchema = z
  .any()
  .meta({ ref: 'InvalidExportSourceStateFault' })

export type InvalidExportSourceStateFault = z.infer<typeof InvalidExportSourceStateFaultSchema>

export const StopActivityStreamResponseSchema = z
  .object({
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          }),
      )
      .exactOptional(),
    KinesisStreamName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Kinesis data stream used for the database activity stream.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ActivityStreamStatusSchema,
        z.any().meta({ description: 'The status of the database activity stream.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopActivityStreamResponse' })

export type StopActivityStreamResponse = z.infer<typeof StopActivityStreamResponseSchema>

export const StopDBClusterResultSchema = z
  .object({ DBCluster: DBClusterSchema.exactOptional() })
  .meta({ ref: 'StopDBClusterResult' })

export type StopDBClusterResult = z.infer<typeof StopDBClusterResultSchema>

export const StopDBInstanceResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'StopDBInstanceResult' })

export type StopDBInstanceResult = z.infer<typeof StopDBInstanceResultSchema>

export const StopDBInstanceAutomatedBackupsReplicationResultSchema = z
  .object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema.exactOptional() })
  .meta({ ref: 'StopDBInstanceAutomatedBackupsReplicationResult' })

export type StopDBInstanceAutomatedBackupsReplicationResult = z.infer<
  typeof StopDBInstanceAutomatedBackupsReplicationResultSchema
>

export const SwitchoverBlueGreenDeploymentResponseSchema = z
  .object({ BlueGreenDeployment: BlueGreenDeploymentSchema.exactOptional() })
  .meta({ ref: 'SwitchoverBlueGreenDeploymentResponse' })

export type SwitchoverBlueGreenDeploymentResponse = z.infer<
  typeof SwitchoverBlueGreenDeploymentResponseSchema
>

export const SwitchoverReadReplicaResultSchema = z
  .object({ DBInstance: DBInstanceSchema.exactOptional() })
  .meta({ ref: 'SwitchoverReadReplicaResult' })

export type SwitchoverReadReplicaResult = z.infer<typeof SwitchoverReadReplicaResultSchema>

export const AddRoleToDBClusterMessageSchema = z
  .object({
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
            'The Amazon Resource Name (ARN) of the IAM role to associate with the Aurora DB cluster, for example <code>arn:aws:iam::123456789012:role/AuroraAccessRole</code>.',
        }),
    ),
    FeatureName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the feature for the DB cluster that the IAM role is to be associated with. For information about supported feature names, see <a>DBEngineVersion</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddRoleToDBClusterMessage' })

export type AddRoleToDBClusterMessage = z.infer<typeof AddRoleToDBClusterMessageSchema>

export const AddRoleToDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB instance to associate the IAM role with.' }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to associate with the DB instance, for example <code>arn:aws:iam::123456789012:role/AccessRole</code>.',
        }),
    ),
    FeatureName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the feature for the DB instance that the IAM role is to be associated with. For information about supported feature names, see <a>DBEngineVersion</a>.',
        }),
    ),
  })
  .meta({ ref: 'AddRoleToDBInstanceMessage' })

export type AddRoleToDBInstanceMessage = z.infer<typeof AddRoleToDBInstanceMessageSchema>

export const AddSourceIdentifierToSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the RDS event notification subscription you want to add a source identifier to.',
        }),
    ),
    SourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'AddSourceIdentifierToSubscriptionMessage' })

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
            'The Amazon RDS resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an RDS Amazon Resource Name (ARN)</a>.',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to be assigned to the Amazon RDS resource.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'AddTagsToResourceMessage' })

export type AddTagsToResourceMessage = z.infer<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = z
  .object({
    ResourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The RDS Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an RDS Amazon Resource Name (ARN)</a>.',
        }),
    ),
    ApplyAction: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code>, <code>hardware-maintenance</code>, <code>ca-certificate-rotation</code> </p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'ApplyPendingMaintenanceActionMessage' })

export type ApplyPendingMaintenanceActionMessage = z.infer<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const AuditPolicyStateSchema = z
  .enum(['locked', 'unlocked'])
  .meta({ ref: 'AuditPolicyState' })

export type AuditPolicyState = z.infer<typeof AuditPolicyStateSchema>

export const AuthorizeDBSecurityGroupIngressMessageSchema = z
  .object({
    DBSecurityGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB security group to add authorization to.' }),
    ),
    CIDRIP: z
      .intersection(StringSchema, z.any().meta({ description: 'The IP range to authorize.' }))
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the EC2 security group to authorize. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          }),
      )
      .exactOptional(),
    EC2SecurityGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Id of the EC2 security group to authorize. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          }),
      )
      .exactOptional(),
    EC2SecurityGroupOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Amazon Web Services account number of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID isn't an acceptable value. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'AuthorizeDBSecurityGroupIngressMessage' })

export type AuthorizeDBSecurityGroupIngressMessage = z.infer<
  typeof AuthorizeDBSecurityGroupIngressMessageSchema
>

export const AwsBackupRecoveryPointArnSchema = z
  .string()
  .regex(
    /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
  )
  .min(43)
  .max(350)
  .meta({ ref: 'AwsBackupRecoveryPointArn' })

export type AwsBackupRecoveryPointArn = z.infer<typeof AwsBackupRecoveryPointArnSchema>

export const BacktrackDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DB cluster identifier of the DB cluster to be backtracked. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        }),
    ),
    BacktrackTo: z.intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The timestamp of the time to backtrack the DB cluster to, specified in ISO 8601 format. For more information about ISO 8601, see the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <note> <p>If the specified time isn\'t a consistent time for the DB cluster, Aurora automatically chooses the nearest possible consistent time for the DB cluster.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain a valid ISO 8601 timestamp.</p> </li> <li> <p>Can\'t contain a timestamp set in the future.</p> </li> </ul> <p>Example: <code>2017-07-08T18:00Z</code> </p>',
        }),
    ),
    Force: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to force the DB cluster to backtrack when binary logging is enabled. Otherwise, an error occurs when binary logging is enabled.',
          }),
      )
      .exactOptional(),
    UseEarliestTimeOnPointInTimeUnavailable: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to backtrack the DB cluster to the earliest possible backtrack time when <i>BacktrackTo</i> is set to a timestamp earlier than the earliest backtrack time. When this parameter is disabled and <i>BacktrackTo</i> is set to a timestamp earlier than the earliest backtrack time, an error occurs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'BacktrackDBClusterMessage' })

export type BacktrackDBClusterMessage = z.infer<typeof BacktrackDBClusterMessageSchema>

export const BucketNameSchema = z.string().regex(/.*/).min(3).max(63).meta({ ref: 'BucketName' })

export type BucketName = z.infer<typeof BucketNameSchema>

export const CancelExportTaskMessageSchema = z
  .object({
    ExportTaskIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of the snapshot or cluster export task to cancel.' }),
    ),
  })
  .meta({ ref: 'CancelExportTaskMessage' })

export type CancelExportTaskMessage = z.infer<typeof CancelExportTaskMessageSchema>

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
      '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'CloudwatchLogsExportConfiguration' })

export type CloudwatchLogsExportConfiguration = z.infer<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const ConnectionPoolConfigurationSchema = z
  .object({
    MaxConnectionsPercent: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.</p> <p>If you specify <code>MaxIdleConnectionsPercent</code>, then you must also include a value for this parameter.</p> <p>Default: 10 for RDS for Microsoft SQL Server, and 100 for all other engines</p> <p>Constraints: Must be between 1 and 100.</p>',
          }),
      )
      .exactOptional(),
    MaxIdleConnectionsPercent: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.</p> <p>If you specify this parameter, then you must also include a value for <code>MaxConnectionsPercent</code>.</p> <p>Default: The default value is half of the value of <code>MaxConnectionsPercent</code>. For example, if <code>MaxConnectionsPercent</code> is 80, then the default value of <code>MaxIdleConnectionsPercent</code> is 40. If the value of <code>MaxConnectionsPercent</code> isn't specified, then for SQL Server, <code>MaxIdleConnectionsPercent</code> is 5, and for all other engines, the default is 50.</p> <p>Constraints: Must be between 0 and the value of <code>MaxConnectionsPercent</code>.</p>",
          }),
      )
      .exactOptional(),
    ConnectionBorrowTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.</p> <p>Default: 120</p> <p>Constraints: between 1 and 3600, or 0 representing unlimited</p>',
          }),
      )
      .exactOptional(),
    SessionPinningFilters: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior.</p> <p>Default: no session pinning filters</p>',
          }),
      )
      .exactOptional(),
    InitQuery: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.</p> <p>Default: no initialization query</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
  })
  .meta({ ref: 'ConnectionPoolConfiguration' })

export type ConnectionPoolConfiguration = z.infer<typeof ConnectionPoolConfigurationSchema>

export const CopyDBClusterParameterGroupMessageSchema = z
  .object({
    SourceDBClusterParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> </ul>',
        }),
    ),
    TargetDBClusterParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>",
        }),
    ),
    TargetDBClusterParameterGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the copied DB cluster parameter group.' }),
    ),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ ref: 'CopyDBClusterParameterGroupMessage' })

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
            '<p>The identifier of the DB cluster snapshot to copy. This parameter isn\'t case-sensitive.</p> <p>You can\'t copy an encrypted, shared DB cluster snapshot from one Amazon Web Services Region to another.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid DB snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid DB cluster snapshot ARN. For more information, go to <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_CopySnapshot.html#USER_CopySnapshot.AcrossRegions"> Copying Snapshots Across Amazon Web Services Regions</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        }),
    ),
    TargetDBClusterSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>",
        }),
    ),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster snapshot. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the Amazon Web Services KMS key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted DB cluster snapshot to another Amazon Web Services Region, you must set <code>KmsKeyId</code> to the Amazon Web Services KMS key identifier you want to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted DB cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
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
              '<p>When you are copying a DB cluster snapshot from one Amazon Web Services GovCloud (US) Region to another, the URL that contains a Signature Version 4 signed request for the <code>CopyDBClusterSnapshot</code> API operation in the Amazon Web Services Region that contains the source DB cluster snapshot to copy. Use the <code>PreSignedUrl</code> parameter when copying an encrypted DB cluster snapshot from another Amazon Web Services Region. Don\'t specify <code>PreSignedUrl</code> when copying an encrypted DB cluster snapshot in the same Amazon Web Services Region.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster snapshot to copy. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region. This is the same identifier for both the <code>CopyDBClusterSnapshot</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>DestinationRegion</code> - The name of the Amazon Web Services Region that the DB cluster snapshot is to be created in.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The DB cluster snapshot identifier for the encrypted DB cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB cluster snapshot from the us-west-2 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:cluster-snapshot:aurora-cluster1-snapshot-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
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
              'A value that indicates whether to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot. By default, tags are not copied.',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the region that contains the snapshot to be copied.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CopyDBClusterSnapshotMessage' })

export type CopyDBClusterSnapshotMessage = z.infer<typeof CopyDBClusterSnapshotMessageSchema>

export const CopyDBParameterGroupMessageSchema = z
  .object({
    SourceDBParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> </ul>',
        }),
    ),
    TargetDBParameterGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>",
        }),
    ),
    TargetDBParameterGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the copied DB parameter group.' }),
    ),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CopyDBParameterGroupMessage' })

export type CopyDBParameterGroupMessage = z.infer<typeof CopyDBParameterGroupMessageSchema>

export const CopyDBSnapshotMessageSchema = z
  .object({
    SourceDBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the source DB snapshot.</p> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid DB snapshot identifier. For example, you might specify <code>rds:mysql-instance1-snapshot-20130805</code>.</p> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid DB snapshot ARN. For example, you might specify <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20130805</code>.</p> <p>If you are copying from a shared manual DB snapshot, this parameter must be the Amazon Resource Name (ARN) of the shared DB snapshot.</p> <p>If you are copying an encrypted snapshot this parameter must be in the ARN format for the source Amazon Web Services Region.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> </ul> <p>Example: <code>rds:mydb-2012-04-02-00-01</code> </p> <p>Example: <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20130805</code> </p>',
        }),
    ),
    TargetDBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the copy of the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-db-snapshot</code> </p>",
        }),
    ),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier for an encrypted DB snapshot. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you copy an encrypted DB snapshot from your Amazon Web Services account, you can specify a value for this parameter to encrypt the copy with a new KMS key. If you don't specify a value for this parameter, then the copy of the DB snapshot is encrypted with the same Amazon Web Services KMS key as the source DB snapshot.</p> <p>If you copy an encrypted DB snapshot that is shared from another Amazon Web Services account, then you must specify a value for this parameter.</p> <p>If you specify this parameter when you copy an unencrypted snapshot, the copy is encrypted.</p> <p>If you copy an encrypted snapshot to a different Amazon Web Services Region, then you must specify an Amazon Web Services KMS key identifier for the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    CopyTags: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "A value that indicates whether to copy all tags from the source DB snapshot to the target DB snapshot. By default, tags aren't copied.",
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
              '<p>When you are copying a snapshot from one Amazon Web Services GovCloud (US) Region to another, the URL that contains a Signature Version 4 signed request for the <code>CopyDBSnapshot</code> API operation in the source Amazon Web Services Region that contains the source DB snapshot to copy.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>You must specify this parameter when you copy an encrypted DB snapshot from another Amazon Web Services Region by using the Amazon RDS API. Don\'t specify <code>PreSignedUrl</code> when you are copying an encrypted DB snapshot in the same Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster snapshot to copy. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>DestinationRegion</code> - The Amazon Web Services Region that the encrypted DB snapshot is copied to. This Amazon Web Services Region is the same one where the <code>CopyDBSnapshot</code> operation is called that contains this presigned URL.</p> <p>For example, if you copy an encrypted DB snapshot from the us-west-2 Amazon Web Services Region to the us-east-1 Amazon Web Services Region, then you call the <code>CopyDBSnapshot</code> operation in the us-east-1 Amazon Web Services Region and provide a presigned URL that contains a call to the <code>CopyDBSnapshot</code> operation in the us-west-2 Amazon Web Services Region. For this example, the <code>DestinationRegion</code> in the presigned URL must be set to the us-east-1 Amazon Web Services Region.</p> </li> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB snapshot in the destination Amazon Web Services Region. This is the same identifier for both the <code>CopyDBSnapshot</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>SourceDBSnapshotIdentifier</code> - The DB snapshot identifier for the encrypted snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB snapshot from the us-west-2 Amazon Web Services Region, then your <code>SourceDBSnapshotIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html">Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of an option group to associate with the copy of the snapshot.</p> <p>Specify this option if you are copying a snapshot from one Amazon Web Services Region to another, and your DB instance uses a nondefault option group. If your source DB instance uses Transparent Data Encryption for Oracle or Microsoft SQL Server, you must specify this option when copying across Amazon Web Services Regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopySnapshot.Options">Option group considerations</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TargetCustomAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The external custom Availability Zone (CAZ) identifier for the target CAZ.</p> <p>Example: <code>rds-caz-aiqhTgQv</code>.</p>',
          }),
      )
      .exactOptional(),
    CopyOptionGroup: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to copy the DB option group associated with the source DB snapshot to the target Amazon Web Services account and associate with the target DB snapshot. The associated option group can be copied only with cross-account snapshot copy calls.',
          }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the region that contains the snapshot to be copied.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CopyDBSnapshotMessage' })

export type CopyDBSnapshotMessage = z.infer<typeof CopyDBSnapshotMessageSchema>

export const CopyOptionGroupMessageSchema = z
  .object({
    SourceOptionGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the source option group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid option group.</p> </li> </ul>',
        }),
    ),
    TargetOptionGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the copied option group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-option-group</code> </p>",
        }),
    ),
    TargetOptionGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the copied option group.' }),
    ),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CopyOptionGroupMessage' })

export type CopyOptionGroupMessage = z.infer<typeof CopyOptionGroupMessageSchema>

export const TargetEngineVersionSchema = z
  .string()
  .regex(/[0-9A-Za-z-_.]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'TargetEngineVersion' })

export type TargetEngineVersion = z.infer<typeof TargetEngineVersionSchema>

export const TargetDBParameterGroupNameSchema = z
  .string()
  .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
  .min(1)
  .max(255)
  .meta({ ref: 'TargetDBParameterGroupName' })

export type TargetDBParameterGroupName = z.infer<typeof TargetDBParameterGroupNameSchema>

export const TargetDBClusterParameterGroupNameSchema = z
  .string()
  .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
  .min(1)
  .max(255)
  .meta({ ref: 'TargetDBClusterParameterGroupName' })

export type TargetDBClusterParameterGroupName = z.infer<
  typeof TargetDBClusterParameterGroupNameSchema
>

export const CreateBlueGreenDeploymentRequestSchema = z
  .object({
    BlueGreenDeploymentName: z.intersection(
      BlueGreenDeploymentNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the blue/green deployment.</p> <p>Constraints:</p> <ul> <li> <p>Can't be the same as an existing blue/green deployment name in the same account and Amazon Web Services Region.</p> </li> </ul>",
        }),
    ),
    Source: z.intersection(
      DatabaseArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the source production database.</p> <p>Specify the database that you want to clone. The blue/green deployment creates this database in the green environment. You can make updates to the database in the green environment, such as an engine version upgrade. When you are ready, you can switch the database in the green environment to be the production database.</p>',
        }),
    ),
    TargetEngineVersion: z
      .intersection(
        TargetEngineVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine version of the database in the green environment.</p> <p>Specify the engine version to upgrade to in the green environment.</p>',
          }),
      )
      .exactOptional(),
    TargetDBParameterGroupName: z
      .intersection(
        TargetDBParameterGroupNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB parameter group associated with the DB instance in the green environment.</p> <p>To test parameter changes, specify a DB parameter group that is different from the one associated with the source DB instance.</p>',
          }),
      )
      .exactOptional(),
    TargetDBClusterParameterGroupName: z
      .intersection(
        TargetDBClusterParameterGroupNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB cluster parameter group associated with the Aurora DB cluster in the green environment.</p> <p>To test parameter changes, specify a DB cluster parameter group that is different from the one associated with the source DB cluster.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the blue/green deployment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBlueGreenDeploymentRequest' })

export type CreateBlueGreenDeploymentRequest = z.infer<
  typeof CreateBlueGreenDeploymentRequestSchema
>

export const CustomEngineNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9-]{1,35}$/)
  .min(1)
  .max(35)
  .meta({ ref: 'CustomEngineName' })

export type CustomEngineName = z.infer<typeof CustomEngineNameSchema>

export const CustomEngineVersionSchema = z
  .string()
  .regex(/^[a-z0-9_.-]{1,60}$/)
  .min(1)
  .max(60)
  .meta({ ref: 'CustomEngineVersion' })

export type CustomEngineVersion = z.infer<typeof CustomEngineVersionSchema>

export const String255Schema = z.string().regex(/.*/).min(1).max(255).meta({ ref: 'String255' })

export type String255 = z.infer<typeof String255Schema>

export const KmsKeyIdOrArnSchema = z
  .string()
  .regex(/[a-zA-Z0-9_:\-\/]+/)
  .min(1)
  .max(2048)
  .meta({ ref: 'KmsKeyIdOrArn' })

export type KmsKeyIdOrArn = z.infer<typeof KmsKeyIdOrArnSchema>

export const DescriptionSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(1000)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const CreateCustomDBEngineVersionMessageSchema = z
  .object({
    Engine: z.intersection(
      CustomEngineNameSchema,
      z
        .any()
        .meta({
          description:
            'The database engine to use for your custom engine version (CEV). The only supported value is <code>custom-oracle-ee</code>.',
        }),
    ),
    EngineVersion: z.intersection(
      CustomEngineVersionSchema,
      z
        .any()
        .meta({
          description:
            'The name of your CEV. The name format is 19.<i>customized_string</i>. For example, a valid CEV name is <code>19.my_cev1</code>. This setting is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Region.',
        }),
    ),
    DatabaseInstallationFilesS3BucketName: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon S3 bucket that contains database installation files for your CEV. For example, a valid bucket name is <code>my-custom-installation-files</code>.',
          }),
      )
      .exactOptional(),
    DatabaseInstallationFilesS3Prefix: z
      .intersection(
        String255Schema,
        z
          .any()
          .meta({
            description:
              "The Amazon S3 directory that contains the database installation files for your CEV. For example, a valid bucket name is <code>123456789012/cev1</code>. If this setting isn't specified, no prefix is assumed.",
          }),
      )
      .exactOptional(),
    ImageId: z
      .intersection(
        String255Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Machine Image (AMI). For RDS Custom for SQL Server, an AMI ID is required to create a CEV. For RDS Custom for Oracle, the default is the most recent AMI available, but you can specify an AMI ID that was used in a different Oracle CEV. Find the AMIs used by your CEVs by calling the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBEngineVersions.html">DescribeDBEngineVersions</a> operation.',
          }),
      )
      .exactOptional(),
    KMSKeyId: z
      .intersection(
        KmsKeyIdOrArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services KMS key identifier for an encrypted CEV. A symmetric encryption KMS key is required for RDS Custom, but optional for Amazon RDS.</p> <p>If you have an existing symmetric encryption KMS key in your account, you can use it with RDS Custom. No further action is necessary. If you don\'t already have a symmetric encryption KMS key in your account, follow the instructions in <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html#create-symmetric-cmk"> Creating a symmetric encryption KMS key</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> <p>You can choose the same symmetric encryption key when you create a CEV and a DB instance, or choose different keys.</p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional description of your CEV.' }),
      )
      .exactOptional(),
    Manifest: z
      .intersection(
        CustomDBEngineVersionManifestSchema,
        z
          .any()
          .meta({
            description:
              '<p>The CEV manifest, which is a JSON document that describes the installation .zip files stored in Amazon S3. Specify the name/value pairs in a file or a quoted string. RDS Custom applies the patches in the order in which they are listed.</p> <p>The following JSON fields are valid:</p> <dl> <dt>MediaImportTemplateVersion</dt> <dd> <p>Version of the CEV manifest. The date is in the format <code>YYYY-MM-DD</code>.</p> </dd> <dt>databaseInstallationFileNames</dt> <dd> <p>Ordered list of installation files for the CEV.</p> </dd> <dt>opatchFileNames</dt> <dd> <p>Ordered list of OPatch installers used for the Oracle DB engine.</p> </dd> <dt>psuRuPatchFileNames</dt> <dd> <p>The PSU and RU patches for this CEV.</p> </dd> <dt>OtherPatchFileNames</dt> <dd> <p>The patches that are not in the list of PSU and RU patches. Amazon RDS applies these patches after applying the PSU and RU patches.</p> </dd> </dl> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.preparing.manifest"> Creating the CEV manifest</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ ref: 'CreateCustomDBEngineVersionMessage' })

export type CreateCustomDBEngineVersionMessage = z.infer<
  typeof CreateCustomDBEngineVersionMessageSchema
>

export const CreateDBClusterEndpointMessageSchema = z
  .object({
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
            'The type of the endpoint, one of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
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
              "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. This parameter is relevant only if the list of static members is empty.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the Amazon RDS resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDBClusterEndpointMessage' })

export type CreateDBClusterEndpointMessage = z.infer<typeof CreateDBClusterEndpointMessageSchema>

export const ScalingConfigurationSchema = z
  .object({
    MinCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
          }),
      )
      .exactOptional(),
    AutoPause: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
          }),
      )
      .exactOptional(),
    SecondsUntilAutoPause: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
          }),
      )
      .exactOptional(),
    TimeoutAction: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SecondsBeforeTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'ScalingConfiguration' })

export type ScalingConfiguration = z.infer<typeof ScalingConfigurationSchema>

export const ServerlessV2ScalingConfigurationSchema = z
  .object({
    MinCapacity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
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
              'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  })
  .meta({ ref: 'ServerlessV2ScalingConfiguration' })

export type ServerlessV2ScalingConfiguration = z.infer<
  typeof ServerlessV2ScalingConfigurationSchema
>

export const CreateDBClusterMessageSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Availability Zones (AZs) where DB instances in the DB cluster can be created.</p> <p>For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html">Choosing the Regions and Availability Zones</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              '<p>The number of days for which automated backups are retained.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the character set (<code>CharacterSet</code>) to associate the DB cluster with.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              "<p>The name for your database of up to 64 alphanumeric characters. If you don't provide a name, Amazon RDS doesn't create a database in the DB cluster you are creating.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for this DB cluster. This parameter is stored as a lowercase string.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        }),
    ),
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the DB cluster parameter group to associate with this DB cluster. If you don't specify a value, then the default DB cluster parameter group for the specified DB engine and version is used.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DB cluster parameter group.</p> </li> </ul>",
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
              '<p>A list of EC2 VPC security groups to associate with this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>A DB subnet group to associate with this DB cluster.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB subnet group.</p> </li> <li> <p>Must not be <code>default</code>.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
          }),
      )
      .exactOptional(),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The database engine to use for this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values: <code>aurora-mysql | aurora-postgresql | mysql | postgres</code> </p>',
        }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the database engine to use.</p> <p>To list all of the available engine versions for Aurora MySQL version 2 (5.7-compatible) and version 3 (MySQL 8.0-compatible), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>You can supply either <code>5.7</code> or <code>8.0</code> to use the default engine version for Aurora MySQL version 2 or version 3, respectively.</p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p>For information about a specific engine, see the following topics:</p> <ul> <li> <p>Aurora MySQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.html">Database engine updates for Amazon Aurora MySQL</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> <li> <p>Aurora PostgreSQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Updates.20180305.html">Amazon Aurora PostgreSQL releases and engine versions</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> <li> <p>RDS for MySQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">Amazon RDS for MySQL</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>RDS for PostgreSQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> </li> </ul> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The port number on which the instances in the DB cluster accept connections.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>RDS for MySQL and Aurora MySQL - <code>3306</code> </p> </li> <li> <p>RDS for PostgreSQL and Aurora PostgreSQL - <code>5432</code> </p> </li> </ul>',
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
              "<p>The name of the master user for the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
              '<p>The password for the master database user.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can contain any printable ASCII character except "/", """, or "@".</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The option group to associate the DB cluster with.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The weekly time range during which system maintenance can occur.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred DB Cluster Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Days must be one of <code>Mon | Tue | Wed | Thu | Fri | Sat | Sun</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a read replica.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>Tags to assign to the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>Specifies whether the DB cluster is encrypted.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              "<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>When a KMS key isn't specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon RDS uses the KMS key used to encrypt the source. Otherwise, Amazon RDS uses your default KMS key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is enabled and <code>ReplicationSourceIdentifier</code> isn't specified, then Amazon RDS uses your default KMS key.</p> </li> </ul> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>If you create a read replica of an encrypted DB cluster in another Amazon Web Services Region, make sure to set <code>KmsKeyId</code> to a KMS key identifier that is valid in the destination Amazon Web Services Region. This KMS key is used to encrypt the read replica in that Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>When you are replicating a DB cluster from one Amazon Web Services GovCloud (US) Region to another, an URL that contains a Signature Version 4 signed request for the <code>CreateDBCluster</code> operation to be called in the source Amazon Web Services Region where the DB cluster is replicated from. Specify <code>PreSignedUrl</code> only when you are performing cross-Region replication from an encrypted DB cluster.</p> <p>The presigned URL must be a valid request for the <code>CreateDBCluster</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster to copy.</p> <p>The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB cluster in the destination Amazon Web Services Region. This should refer to the same KMS key for both the <code>CreateDBCluster</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>DestinationRegion</code> - The name of the Amazon Web Services Region that Aurora read replica will be created in.</p> </li> <li> <p> <code>ReplicationSourceIdentifier</code> - The DB cluster identifier for the encrypted DB cluster to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB cluster from the us-west-2 Amazon Web Services Region, then your <code>ReplicationSourceIdentifier</code> would look like Example: <code>arn:aws:rds:us-west-2:123456789012:cluster:aurora-cluster1</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note> <p>Valid for Cluster Type: Aurora DB clusters only</p><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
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
              '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target backtrack window, in seconds. To disable backtracking, set this value to <code>0</code>.</p> <p>Valid for Cluster Type: Aurora MySQL DB clusters only</p> <p>Default: <code>0</code> </p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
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
              '<p>The list of log types that need to be enabled for exporting to CloudWatch Logs.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>Aurora MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>Aurora PostgreSQL - <code>postgresql</code> </p> </li> <li> <p>RDS for MySQL - <code>error | general | slowquery</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>The <code>serverless</code> engine mode only applies for Aurora Serverless v1 DB clusters.</p> <p>For information about limitations and requirements for Serverless DB clusters, see the following sections in the <i>Amazon Aurora User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html#aurora-serverless.limitations">Limitations of Aurora Serverless v1</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.requirements.html">Requirements for Aurora Serverless v2</a> </p> </li> </ul> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    ScalingConfiguration: z
      .intersection(
        ScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              "<p>Specifies whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    GlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The global cluster ID of an Aurora cluster that becomes the primary cluster in the new global database cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    EnableHttpEndpoint: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable the HTTP endpoint for an Aurora Serverless v1 DB cluster. By default, the HTTP endpoint is disabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              '<p>Specifies whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Active Directory directory ID to create the DB cluster in.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos authentication to authenticate users that connect to the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              '<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    EnableGlobalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.</p> <p>You can set this value only on Aurora DB clusters that are members of an Aurora global database. With this parameter enabled, a secondary cluster can forward writes to the current primary cluster, and the resulting changes are replicated back to this cluster. For the primary DB cluster of an Aurora global database, this value is used immediately if the primary is demoted by a global cluster API operation, but it does nothing until then.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    DBClusterInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example <code>db.m6gd.xlarge</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>This setting is required to create a Multi-AZ DB cluster.</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage type to associate with the DB cluster.</p> <p>For information on storage types for Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html#aurora-storage-type">Storage configurations for Amazon Aurora DB clusters</a>. For information on storage types for Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/create-multi-az-db-cluster.html#create-multi-az-db-cluster-settings">Settings for creating Multi-AZ DB clusters</a>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora | aurora-iopt1</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul> <p>Default:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul>',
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
              '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>Must be a multiple between .5 and 50 of the storage amount for the DB cluster.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul>",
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
              '<p>Specifies whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, also set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>',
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
              '<p>The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs. An example is <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting up and enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>Specifies whether to turn on Performance Insights for the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>",
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS issues an error.</p>",
          }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB cluster.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    DBSystemId: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    EnableLocalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether read replicas can forward write operations to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the region that contains the source for the read replica.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBClusterMessage' })

export type CreateDBClusterMessage = z.infer<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing DB cluster parameter group.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        }),
    ),
    DBParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.</p> <p> <b>Aurora MySQL</b> </p> <p>Example: <code>aurora-mysql5.7</code>, <code>aurora-mysql8.0</code> </p> <p> <b>Aurora PostgreSQL</b> </p> <p>Example: <code>aurora-postgresql14</code> </p> <p> <b>RDS for MySQL</b> </p> <p>Example: <code>mysql8.0</code> </p> <p> <b>RDS for PostgreSQL</b> </p> <p>Example: <code>postgres12</code> </p> <p>To list all of the available parameter group families for a DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine &lt;engine&gt;</code> </p> <p>For example, to list all of the available parameter group families for the Aurora PostgreSQL DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine aurora-postgresql</code> </p> <note> <p>The output contains duplicates.</p> </note> <p>The following are the valid DB engine values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> </ul>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the DB cluster parameter group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the DB cluster parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBClusterParameterGroupMessage' })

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
            "<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>",
        }),
    ),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier of the DB cluster to create a snapshot for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to be assigned to the DB cluster snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBClusterSnapshotMessage' })

export type CreateDBClusterSnapshotMessage = z.infer<typeof CreateDBClusterSnapshotMessageSchema>

export const CreateDBInstanceMessageSchema = z
  .object({
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, no database is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>MariaDB</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, no database is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, a database named <code>postgres</code> is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters, numbers, or underscores.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>Oracle</b> </p> <p>The Oracle System ID (SID) of the created DB instance. If you don't specify a value, the default value is <code>ORCL</code>. You can't specify the string <code>null</code>, or any other reserved word, for <code>DBName</code>.</p> <p>Default: <code>ORCL</code> </p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 8 characters</p> </li> </ul> <p> <b>Amazon RDS Custom for Oracle</b> </p> <p>The Oracle System ID (SID) of the created RDS Custom DB instance. If you don't specify a value, the default value is <code>ORCL</code> for non-CDBs and <code>RDSCDB</code> for CDBs.</p> <p>Default: <code>ORCL</code> </p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 8 alphanumeric characters.</p> </li> <li> <p>It must contain a letter.</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul> <p> <b>Amazon RDS Custom for SQL Server</b> </p> <p>Not applicable. Must be null.</p> <p> <b>SQL Server</b> </p> <p>Not applicable. Must be null.</p> <p> <b>Amazon Aurora MySQL</b> </p> <p>The name of the database to create when the primary DB instance of the Aurora MySQL DB cluster is created. If this parameter isn't specified for an Aurora MySQL DB cluster, no database is created in the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul> <p> <b>Amazon Aurora PostgreSQL</b> </p> <p>The name of the database to create when the primary DB instance of the Aurora PostgreSQL DB cluster is created. If this parameter isn't specified for an Aurora PostgreSQL DB cluster, a database named <code>postgres</code> is created in the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 63 alphanumeric characters.</p> </li> <li> <p>It must begin with a letter. Subsequent characters can be letters, underscores, or digits (0 to 9).</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for this DB instance. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
        }),
    ),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of storage in gibibytes (GiB) to allocate for the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Aurora cluster volumes automatically grow as the amount of data in your database increases, though you are only charged for the space that you use in an Aurora cluster volume.</p> <dl> <dt>Amazon RDS Custom</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 40 to 65536 for RDS Custom for Oracle, 16384 for RDS Custom for SQL Server.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 40 to 65536 for RDS Custom for Oracle, 16384 for RDS Custom for SQL Server.</p> </li> </ul> </dd> <dt>RDS for MariaDB</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for MySQL</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for Oracle</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 10 to 3072.</p> </li> </ul> </dd> <dt>RDS for PostgreSQL</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for SQL Server</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 20 to 16384.</p> </li> <li> <p>Web and Express editions: Must be an integer from 20 to 16384.</p> </li> </ul> </li> <li> <p>Provisioned IOPS storage (io1):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 100 to 16384.</p> </li> <li> <p>Web and Express editions: Must be an integer from 100 to 16384.</p> </li> </ul> </li> <li> <p>Magnetic storage (standard):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 20 to 1024.</p> </li> <li> <p>Web and Express editions: Must be an integer from 20 to 1024.</p> </li> </ul> </li> </ul> </dd> </dl>",
          }),
      )
      .exactOptional(),
    DBInstanceClass: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The compute and memory capacity of the DB instance, for example <code>db.m5.large</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance classes</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.DBInstanceClass.html">Aurora DB instance classes</a> in the <i>Amazon Aurora User Guide</i>.',
        }),
    ),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The database engine to use for this DB instance.</p> <p>Not every database engine is available in every Amazon Web Services Region.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> (for Aurora MySQL DB instances)</p> </li> <li> <p> <code>aurora-postgresql</code> (for Aurora PostgreSQL DB instances)</p> </li> <li> <p> <code>custom-oracle-ee</code> (for RDS Custom for Oracle DB instances)</p> </li> <li> <p> <code>custom-oracle-ee-cdb</code> (for RDS Custom for Oracle DB instances)</p> </li> <li> <p> <code>custom-sqlserver-ee</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>custom-sqlserver-se</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>custom-sqlserver-web</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        }),
    ),
    MasterUsername: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name for the master user.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The name for the master user is managed by the DB cluster.</p> <p>This setting is required for RDS DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters, numbers, or underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
              '<p>The password for the master user.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The password for the master user is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> <li> <p>Can include any printable ASCII character except "/", """, or "@".</p> </li> </ul> <p>Length Constraints:</p> <ul> <li> <p>RDS for MariaDB - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Microsoft SQL Server - Must contain from 8 to 128 characters.</p> </li> <li> <p>RDS for MySQL - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Oracle - Must contain from 8 to 30 characters.</p> </li> <li> <p>RDS for PostgreSQL - Must contain from 8 to 128 characters.</p> </li> </ul>',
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
              '<p>A list of DB security groups to associate with this DB instance.</p> <p>This setting applies to the legacy EC2-Classic platform, which is no longer used to create new DB instances. Use the <code>VpcSecurityGroupIds</code> setting instead.</p>',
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
              "<p>A list of Amazon EC2 VPC security groups to associate with this DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The associated list of EC2 VPC security groups is managed by the DB cluster.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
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
              "<p>The Availability Zone (AZ) where the database will be created. For information on Amazon Web Services Regions and Availability Zones, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html\">Regions and Availability Zones</a>.</p> <p>For Amazon Aurora, each Aurora DB cluster hosts copies of its storage in three separate Availability Zones. Specify one of these Availability Zones. Aurora automatically chooses an appropriate Availability Zone if you don't specify one.</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Constraints:</p> <ul> <li> <p>The <code>AvailabilityZone</code> parameter can't be specified if the DB instance is a Multi-AZ deployment.</p> </li> <li> <p>The specified Availability Zone must be in the same Amazon Web Services Region as the current endpoint.</p> </li> </ul> <p>Example: <code>us-east-1d</code> </p>",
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
              '<p>A DB subnet group to associate with this DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB subnet group.</p> </li> <li> <p>Must not be <code>default</code>.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
              '<p>The time range each week during which system maintenance can occur. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>The day values must be <code>mon | tue | wed | thu | fri | sat | sun</code>. </p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              "<p>The name of the DB parameter group to associate with this DB instance. If you don't specify a value, then Amazon RDS uses the default DB parameter group for the specified DB engine and version.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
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
              "<p>The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. Setting this parameter to <code>0</code> disables automated backups.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The retention period for automated backups is managed by the DB cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> <li> <p>Can't be set to 0 for an RDS Custom for Oracle DB instance.</p> </li> </ul>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The daily time range for creating automated backups is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              "<p>The port number on which the database accepts connections.</p> <p>This setting doesn't apply to Aurora DB instances. The port number is managed by the cluster.</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>RDS for MariaDB - <code>3306</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>1433</code> </p> </li> <li> <p>RDS for MySQL - <code>3306</code> </p> </li> <li> <p>RDS for Oracle - <code>1521</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>5432</code> </p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>For RDS for Microsoft SQL Server, the value can't be <code>1234</code>, <code>1434</code>, <code>3260</code>, <code>3343</code>, <code>3389</code>, <code>47001</code>, or <code>49152-49156</code>.</p> </li> </ul>",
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
              "<p>Specifies whether the DB instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (DB instance Availability Zones (AZs) are managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>",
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
              '<p>The version number of the database engine to use.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The version number of the database engine the DB instance uses is managed by the DB cluster.</p> <p>For a list of valid engine versions, use the <code>DescribeDBEngineVersions</code> operation.</p> <p>The following are the database engines and links to information about the major and minor versions that are available with Amazon RDS. Not every database engine is available for every Amazon Web Services Region.</p> <dl> <dt>Amazon RDS Custom for Oracle</dt> <dd> <p>A custom engine version (CEV) that you have previously created. This setting is required for RDS Custom for Oracle. The CEV name has the following format: 19.<i>customized_string</i>. A valid CEV name is <code>19.my_cev1</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-creating.html#custom-creating.create"> Creating an RDS Custom for Oracle DB instance</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>Amazon RDS Custom for SQL Server</dt> <dd> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits-MS.html">RDS Custom for SQL Server general requirements</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for MariaDB</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MariaDB.html#MariaDB.Concepts.VersionMgmt">MariaDB on Amazon RDS versions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for Microsoft SQL Server</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SQLServer.html#SQLServer.Concepts.General.VersionSupport">Microsoft SQL Server versions on Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for MySQL</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">MySQL on Amazon RDS versions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for Oracle</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.Oracle.PatchComposition.html">Oracle Database Engine release notes</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for PostgreSQL</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL versions and extensions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> </dl>',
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
              '<p>Specifies whether minor engine upgrades are applied automatically to the DB instance during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>If you create an RDS Custom DB instance, you must set <code>AutoMinorVersionUpgrade</code> to <code>false</code>.</p>',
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
              "<p>The license model information for this DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p>RDS for MariaDB - <code>general-public-license</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>license-included</code> </p> </li> <li> <p>RDS for MySQL - <code>general-public-license</code> </p> </li> <li> <p>RDS for Oracle - <code>bring-your-own-license | license-included</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql-license</code> </p> </li> </ul>",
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
              '<p>The amount of Provisioned IOPS (input/output operations per second) to initially allocate for the DB instance. For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html">Amazon RDS DB instance storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. Storage is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>For RDS for MariaDB, MySQL, Oracle, and PostgreSQL - Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> </li> <li> <p>For RDS for SQL Server - Must be a multiple between 1 and 50 of the storage amount for the DB instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The option group to associate the DB instance with.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group. Also, that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>For supported engines, the character set (<code>CharacterSet</code>) to associate the DB instance with.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora - The character set is managed by the DB cluster. For more information, see <code>CreateDBCluster</code>.</p> </li> <li> <p>RDS Custom - However, if you need to change the character set, you can change it on the database itself.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    NcharCharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the NCHAR character set for the Oracle DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB instance is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB instance is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB instance is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB instance is public.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the DB instance.' }),
      )
      .exactOptional(),
    DBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of the DB cluster that this DB instance will belong to.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The storage type to associate with the DB instance.</p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Storage is managed by the DB cluster.</p> <p>Valid Values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>Default: <code>io1</code>, if the <code>Iops</code> parameter is specified. Otherwise, <code>gp2</code>.</p>",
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
              "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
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
              "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              "<p>Specifes whether the DB instance is encrypted. By default, it isn't encrypted.</p> <p>For RDS Custom DB instances, either enable this setting or leave it unset. Otherwise, Amazon RDS reports an error.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The encryption for DB instances is managed by the DB cluster.</p>",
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
              "<p>The Amazon Web Services KMS key identifier for an encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The Amazon Web Services KMS key identifier is managed by the DB cluster. For more information, see <code>CreateDBCluster</code>.</p> <p>If <code>StorageEncrypted</code> is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>For Amazon RDS Custom, a KMS key is required for DB instances. For most RDS engines, if you leave this parameter empty while enabling <code>StorageEncrypted</code>, the engine uses the default KMS key. However, RDS Custom doesn't use the default key when this parameter is empty. You must explicitly specify a key.</p>",
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Active Directory directory ID to create the DB instance in. Currently, only Microsoft SQL Server, MySQL, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The domain is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DomainFqdn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainOu: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainAuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          }),
      )
      .exactOptional(),
    DomainDnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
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
              "<p>Specifies whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting.</p>",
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
              "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collection of Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>",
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
              '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting Up and Enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, then you must supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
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
              "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The domain is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>",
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
              '<p>The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>Default: <code>1</code> </p> <p>Valid Values: <code>0 - 15</code> </p>',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone of the DB instance. The time zone parameter is currently supported only by <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SQLServer.html#SQLServer.Concepts.General.TimeZone">Microsoft SQL Server</a>.',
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
              '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (Mapping Amazon Web Services IAM accounts to database accounts is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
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
              '<p>Specifies whether to enable Performance Insights for the DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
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
              "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS returns an error.</p>",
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
              '<p>The list of log types that need to be enabled for exporting to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch"> Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (CloudWatch Logs exports are managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>RDS for MariaDB - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>agent | error</code> </p> </li> <li> <p>RDS for MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>RDS for Oracle - <code>alert | audit | listener | trace | oemagent</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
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
              "<p>Specifies whether the DB instance has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html\"> Deleting a DB Instance</a>.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. You can enable or disable deletion protection for the DB cluster. For more information, see <code>CreateDBCluster</code>. DB instances in a DB cluster can be deleted even when deletion protection is enabled for the DB cluster.</p>",
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (Storage is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    EnableCustomerOwnedIp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomIamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance.</p> <p>This setting is required for RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    BackupTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The location for storing automated backups and manual snapshots.</p> <p>Valie Values:</p> <ul> <li> <p> <code>outposts</code> (Amazon Web Services Outposts)</p> </li> <li> <p> <code>region</code> (Amazon Web Services Region)</p> </li> </ul> <p>Default: <code>region</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The storage throughput value for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The CA certificate identifier to use for the DB instance\'s server certificate.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DBSystemId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. In this context, the term "Oracle database instance" refers exclusively to the system global area (SGA) and Oracle background processes. If you don\'t specify a SID, the value defaults to <code>RDSCDB</code>. The Oracle SID is also the name of your CDB.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBInstanceMessage' })

export type CreateDBInstanceMessage = z.infer<typeof CreateDBInstanceMessageSchema>

export const CreateDBInstanceReadReplicaMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The DB instance identifier of the read replica. This identifier is the unique key that identifies a DB instance. This parameter is stored as a lowercase string.',
        }),
    ),
    SourceDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the DB instance that will act as the source for the read replica. Each DB instance can have up to 15 read replicas, with the exception of Oracle and SQL Server, which can have up to five.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier of an existing MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server DB instance.</p> </li> <li> <p>Can\'t be specified if the <code>SourceDBClusterIdentifier</code> parameter is also specified.</p> </li> <li> <p>For the limitations of Oracle read replicas, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.limitations.html#oracle-read-replicas.limitations.versions-and-licenses">Version and licensing considerations for RDS for Oracle replicas</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>For the limitations of SQL Server read replicas, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.ReadReplicas.html#SQLServer.ReadReplicas.Limitations">Read replica limitations with SQL Server</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>The specified DB instance must have automatic backups enabled, that is, its backup retention period must be greater than 0.</p> </li> <li> <p>If the source DB instance is in the same Amazon Web Services Region as the read replica, specify a valid DB instance identifier.</p> </li> <li> <p>If the source DB instance is in a different Amazon Web Services Region from the read replica, specify a valid DB instance ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing">Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>. This doesn\'t apply to SQL Server or RDS Custom, which don\'t support cross-Region replicas.</p> </li> </ul>',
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
              '<p>The compute and memory capacity of the read replica, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Default: Inherits from the source DB instance.</p>',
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
              "<p>The Availability Zone (AZ) where the read replica will be created.</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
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
              '<p>The port number that the DB instance uses for connections.</p> <p>Default: Inherits from the source DB instance</p> <p>Valid Values: <code>1150-65535</code> </p>',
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
              "<p>A value that indicates whether the read replica is in a Multi-AZ deployment.</p> <p>You can create a read replica as a Multi-AZ DB instance. RDS creates a standby of your replica in another Availability Zone for failover support for the replica. Creating your read replica as a Multi-AZ DB instance is independent of whether the source is a Multi-AZ DB instance or a Multi-AZ DB cluster.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>A value that indicates whether minor engine upgrades are applied automatically to the read replica during the maintenance window.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Inherits from the source DB instance</p>",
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
        z
          .any()
          .meta({
            description:
              "<p>The option group the DB instance is associated with. If omitted, the option group associated with the source instance or cluster is used.</p> <note> <p>For SQL Server, you must use the option group associated with the source.</p> </note> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then Amazon RDS uses the <code>DBParameterGroup</code> of source DB instance for a same Region read replica, or the default <code>DBParameterGroup</code> for the specified DB engine for a cross-Region read replica.</p> <p>Specifying a parameter group for this operation is only supported for MySQL and Oracle DB instances. It isn't supported for RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies a DB subnet group for the DB instance. The new DB instance is created in the VPC associated with the DB subnet group. If no DB subnet group is specified, then the new DB instance isn't created in a VPC.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBSubnetGroup.</p> </li> <li> <p>The specified DB subnet group must be in the same Amazon Web Services Region in which the operation is running.</p> </li> <li> <p>All read replicas in one Amazon Web Services Region that are created from the same source DB instance must either:&gt;</p> <ul> <li> <p>Specify DB subnet groups from the same VPC. All these read replicas are created in the same VPC.</p> </li> <li> <p>Not specify a DB subnet group. All these read replicas are created outside of any VPC.</p> </li> </ul> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>",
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
              "<p>A list of Amazon EC2 VPC security groups to associate with the read replica.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the read replica.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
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
              'A value that indicates whether to copy all tags from the read replica to snapshots of the read replica. By default, tags are not copied.',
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
              "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the read replica. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>",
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
              '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, go to <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
              "<p>The Amazon Web Services KMS key identifier for an encrypted read replica.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you create an encrypted read replica in the same Amazon Web Services Region as the source DB instance or Multi-AZ DB cluster, don't specify a value for this parameter. A read replica in the same Amazon Web Services Region is always encrypted with the same KMS key as the source DB instance or cluster.</p> <p>If you create an encrypted read replica in a different Amazon Web Services Region, then you must specify a KMS key identifier for the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>You can't create an encrypted read replica from an unencrypted DB instance or Multi-AZ DB cluster.</p> <p>This setting doesn't apply to RDS Custom, which uses the same KMS key as the primary replica.</p>",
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
              "<p>When you are creating a read replica from one Amazon Web Services GovCloud (US) Region to another or from one China Amazon Web Services Region to another, the URL that contains a Signature Version 4 signed request for the <code>CreateDBInstanceReadReplica</code> API operation in the source Amazon Web Services Region that contains the source DB instance.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions and China Amazon Web Services Regions. It's ignored in other Amazon Web Services Regions.</p> <p>This setting applies only when replicating from a source DB <i>instance</i>. Source DB clusters aren't supported in Amazon Web Services GovCloud (US) Regions and China Amazon Web Services Regions.</p> <p>You must specify this parameter when you create an encrypted read replica from another Amazon Web Services Region by using the Amazon RDS API. Don't specify <code>PreSignedUrl</code> when you are creating an encrypted read replica in the same Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CreateDBInstanceReadReplica</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted source DB instance. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>DestinationRegion</code> - The Amazon Web Services Region that the encrypted read replica is created in. This Amazon Web Services Region is the same one where the <code>CreateDBInstanceReadReplica</code> operation is called that contains this presigned URL.</p> <p>For example, if you create an encrypted DB instance in the us-west-1 Amazon Web Services Region, from a source DB instance in the us-east-2 Amazon Web Services Region, then you call the <code>CreateDBInstanceReadReplica</code> operation in the us-east-1 Amazon Web Services Region and provide a presigned URL that contains a call to the <code>CreateDBInstanceReadReplica</code> operation in the us-west-2 Amazon Web Services Region. For this example, the <code>DestinationRegion</code> in the presigned URL must be set to the us-east-1 Amazon Web Services Region.</p> </li> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the key to use to encrypt the read replica in the destination Amazon Web Services Region. This is the same identifier for both the <code>CreateDBInstanceReadReplica</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>SourceDBInstanceIdentifier</code> - The DB instance identifier for the encrypted DB instance to be replicated. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are creating an encrypted read replica from a DB instance in the us-west-2 Amazon Web Services Region, then your <code>SourceDBInstanceIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:instance:mysql-instance1-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html\">Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> <p> <code>SourceRegion</code> isn't supported for SQL Server, because Amazon RDS for SQL Server doesn't support cross-Region read replicas.</p> </note> <p>This setting doesn't apply to RDS Custom.</p><note><p>If you supply a value for this operation's <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>",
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
              '<p>A value that indicates whether to enable Performance Insights for the read replica.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
              "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data. The default is 7 days. The following values are valid:</p> <ul> <li> <p>7</p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23</p> </li> <li> <p>731</p> </li> </ul> <p>For example, the following values are valid:</p> <ul> <li> <p>93 (3 months * 31)</p> </li> <li> <p>341 (11 months * 31)</p> </li> <li> <p>589 (19 months * 31)</p> </li> <li> <p>731</p> </li> </ul> <p>If you specify a retention period such as 94, which isn't a valid value, RDS issues an error.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              '<p>The list of logs that the new DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    UseDefaultProcessorFeatures: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Active Directory directory ID to create the DB instance in. Currently, only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
              "<p>The name of the IAM role to be used when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    DomainFqdn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainOu: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainAuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          }),
      )
      .exactOptional(),
    DomainDnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
          }),
      )
      .exactOptional(),
    ReplicaMode: z
      .intersection(
        ReplicaModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The open mode of the replica database: mounted or read-only.</p> <note> <p>This parameter is only supported for Oracle DB instances.</p> </note> <p>Mounted DB replicas are included in Oracle Database Enterprise Edition. The main use case for mounted replicas is cross-Region disaster recovery. The primary database doesn't use Active Data Guard to transmit information to the mounted replica. Because it doesn't accept user connections, a mounted replica can't serve a read-only workload.</p> <p>You can create a combination of mounted and read-only DB replicas for the same primary DB instance. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html\">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For RDS Custom, you must specify this parameter and set it to <code>mounted</code>. The value won't be set by default. After replica creation, you can manage the open mode manually.</p>",
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomIamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for read replica. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the storage throughput value for the read replica.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
          }),
      )
      .exactOptional(),
    EnableCustomerOwnedIp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts read replica.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the read replica from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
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
              '<p>The amount of storage (in gibibytes) to allocate initially for the read replica. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your read replica so that the create operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          }),
      )
      .exactOptional(),
    SourceDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier of the Multi-AZ DB cluster that will act as the source for the read replica. Each DB cluster can have up to 15 read replicas.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier of an existing Multi-AZ DB cluster.</p> </li> <li> <p>Can't be specified if the <code>SourceDBInstanceIdentifier</code> parameter is also specified.</p> </li> <li> <p>The specified DB cluster must have automatic backups enabled, that is, its backup retention period must be greater than 0.</p> </li> <li> <p>The source DB cluster must be in the same Amazon Web Services Region as the read replica. Cross-Region replication isn't supported.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the region that contains the source for the read replica.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDBInstanceReadReplicaMessage' })

export type CreateDBInstanceReadReplicaMessage = z.infer<
  typeof CreateDBInstanceReadReplicaMessageSchema
>

export const CreateDBParameterGroupMessageSchema = z
  .object({
    DBParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>",
        }),
    ),
    DBParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.</p> <p>To list all of the available parameter group families for a DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine &lt;engine&gt;</code> </p> <p>For example, to list all of the available parameter group families for the MySQL DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine mysql</code> </p> <note> <p>The output contains duplicates.</p> </note> <p>The following are the valid DB engine values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the DB parameter group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the DB parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBParameterGroupMessage' })

export type CreateDBParameterGroupMessage = z.infer<typeof CreateDBParameterGroupMessageSchema>

export const DBProxyNameSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
  .min(1)
  .max(63)
  .meta({ ref: 'DBProxyName' })

export type DBProxyName = z.infer<typeof DBProxyNameSchema>

export const DBProxyEndpointNameSchema = z
  .string()
  .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
  .min(1)
  .max(63)
  .meta({ ref: 'DBProxyEndpointName' })

export type DBProxyEndpointName = z.infer<typeof DBProxyEndpointNameSchema>

export const CreateDBProxyEndpointRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      DBProxyNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the DB proxy associated with the DB proxy endpoint that you create.',
        }),
    ),
    DBProxyEndpointName: z.intersection(
      DBProxyEndpointNameSchema,
      z.any().meta({ description: 'The name of the DB proxy endpoint to create.' }),
    ),
    VpcSubnetIds: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The VPC subnet IDs for the DB proxy endpoint that you create. You can specify a different set of subnet IDs than for the original DB proxy.',
        }),
    ),
    VpcSecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The VPC security group IDs for the DB proxy endpoint that you create. You can specify a different set of security group IDs than for the original DB proxy. The default is the default security group for the VPC.',
          }),
      )
      .exactOptional(),
    TargetRole: z
      .intersection(
        DBProxyEndpointTargetRoleSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the DB proxy endpoint can be used for read/write or read-only operations. The default is <code>READ_WRITE</code>. The only role that proxies for RDS for Microsoft SQL Server support is <code>READ_WRITE</code>.',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ ref: 'CreateDBProxyEndpointRequest' })

export type CreateDBProxyEndpointRequest = z.infer<typeof CreateDBProxyEndpointRequestSchema>

export const EngineFamilySchema = z
  .enum(['MYSQL', 'POSTGRESQL', 'SQLSERVER'])
  .meta({ ref: 'EngineFamily' })

export type EngineFamily = z.infer<typeof EngineFamilySchema>

export const UserAuthConfigListSchema = z
  .array(UserAuthConfigSchema)
  .meta({ ref: 'UserAuthConfigList' })

export type UserAuthConfigList = z.infer<typeof UserAuthConfigListSchema>

export const CreateDBProxyRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The identifier for the proxy. This name must be unique for all proxies owned by your Amazon Web Services account in the specified Amazon Web Services Region. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
        }),
    ),
    EngineFamily: z.intersection(
      EngineFamilySchema,
      z
        .any()
        .meta({
          description:
            'The kinds of databases that the proxy can connect to. This value determines which database network protocol the proxy recognizes when it interprets network traffic to and from the database. For Aurora MySQL, RDS for MariaDB, and RDS for MySQL databases, specify <code>MYSQL</code>. For Aurora PostgreSQL and RDS for PostgreSQL databases, specify <code>POSTGRESQL</code>. For RDS for Microsoft SQL Server, specify <code>SQLSERVER</code>.',
        }),
    ),
    Auth: z.intersection(
      UserAuthConfigListSchema,
      z.any().meta({ description: 'The authorization mechanism that the proxy uses.' }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in Amazon Web Services Secrets Manager.',
        }),
    ),
    VpcSubnetIds: z.intersection(
      StringListSchema,
      z.any().meta({ description: 'One or more VPC subnet IDs to associate with the new proxy.' }),
    ),
    VpcSecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'One or more VPC security group IDs to associate with the new proxy.',
          }),
      )
      .exactOptional(),
    RequireTLS: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean parameter that specifies whether Transport Layer Security (TLS) encryption is required for connections to the proxy. By enabling this setting, you can enforce encrypted TLS connections to the proxy.',
          }),
      )
      .exactOptional(),
    IdleClientTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it. You can set this value higher or lower than the connection timeout limit for the associated database.',
          }),
      )
      .exactOptional(),
    DebugLogging: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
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
              'An optional set of key-value pairs to associate arbitrary data of your choosing with the proxy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDBProxyRequest' })

export type CreateDBProxyRequest = z.infer<typeof CreateDBProxyRequestSchema>

export const CreateDBSecurityGroupMessageSchema = z
  .object({
    DBSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the DB security group. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can\'t end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Must not be "Default"</p> </li> </ul> <p>Example: <code>mysecuritygroup</code> </p>',
        }),
    ),
    DBSecurityGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the DB security group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the DB security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBSecurityGroupMessage' })

export type CreateDBSecurityGroupMessage = z.infer<typeof CreateDBSecurityGroupMessageSchema>

export const CreateDBSnapshotMessageSchema = z
  .object({
    DBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for the DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        }),
    ),
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the DB instance that you want to create the snapshot of.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        }),
    ),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBSnapshotMessage' })

export type CreateDBSnapshotMessage = z.infer<typeof CreateDBSnapshotMessageSchema>

export const SubnetIdentifierListSchema = z
  .array(z.intersection(StringSchema, z.any()))
  .meta({ ref: 'SubnetIdentifierList' })

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.</p> </li> <li> <p>Must not be default.</p> </li> <li> <p>First character must be a letter.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
        z.any().meta({ description: 'Tags to assign to the DB subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateDBSubnetGroupMessage' })

export type CreateDBSubnetGroupMessage = z.infer<typeof CreateDBSubnetGroupMessageSchema>

export const CreateEventSubscriptionMessageSchema = z
  .object({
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
              "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you set this parameter to <code>db-instance</code>. For RDS Proxy events, specify <code>db-proxy</code>. If this value isn't specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>",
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
              'A list of event categories for a particular source type (<code>SourceType</code>) that you want to subscribe to. You can see a list of the categories for a given source type in the "Amazon RDS event categories and event messages" section of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html"> <i>Amazon RDS User Guide</i> </a> or the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Messages.html"> <i>Amazon Aurora User Guide</i> </a>. You can also see this list by using the <code>DescribeEventCategories</code> operation.',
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
              "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens. It can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are supplied, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> </ul>",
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
              "A value that indicates whether to activate the subscription. If the event notification subscription isn't activated, the subscription is created but not active.",
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateEventSubscriptionMessage' })

export type CreateEventSubscriptionMessage = z.infer<typeof CreateEventSubscriptionMessageSchema>

export const CreateGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster identifier for this global database cluster. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    SourceDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) to use as the primary cluster of the global database.</p> <p>If you provide a value for this parameter, don't specify values for the following settings because Amazon Aurora uses the values from the specified source DB cluster:</p> <ul> <li> <p> <code>DatabaseName</code> </p> </li> <li> <p> <code>Engine</code> </p> </li> <li> <p> <code>EngineVersion</code> </p> </li> <li> <p> <code>StorageEncrypted</code> </p> </li> </ul>",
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
              "<p>The database engine to use for this global database cluster.</p> <p>Valid Values: <code>aurora-mysql | aurora-postgresql</code> </p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the engine of the source DB cluster.</p> </li> </ul>",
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
              "<p>The engine version to use for this global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the engine version of the source DB cluster.</p> </li> </ul>",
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
              "Specifies whether to enable deletion protection for the new global database cluster. The global database can't be deleted when deletion protection is enabled.",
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
              "<p>The name for your database of up to 64 alphanumeric characters. If you don't specify a name, Amazon Aurora doesn't create a database in the global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the database name from the source DB cluster.</p> </li> </ul>",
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
              "<p>Specifies whether to enable storage encryption for the new global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the setting from the source DB cluster.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGlobalClusterMessage' })

export type CreateGlobalClusterMessage = z.infer<typeof CreateGlobalClusterMessageSchema>

export const CreateOptionGroupMessageSchema = z
  .object({
    OptionGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the name of the option group to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>myoptiongroup</code> </p>",
        }),
    ),
    EngineName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name of the engine that this option group should be associated with.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        }),
    ),
    MajorEngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the major version of the engine that this option group should be associated with.',
        }),
    ),
    OptionGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description of the option group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to assign to the option group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'CreateOptionGroupMessage' })

export type CreateOptionGroupMessage = z.infer<typeof CreateOptionGroupMessageSchema>

export const CustomEngineVersionStatusSchema = z
  .enum(['available', 'inactive', 'inactive-except-restore'])
  .meta({ ref: 'CustomEngineVersionStatus' })

export type CustomEngineVersionStatus = z.infer<typeof CustomEngineVersionStatusSchema>

export const DBClusterIdentifierSchema = z
  .string()
  .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(255)
  .meta({ ref: 'DBClusterIdentifier' })

export type DBClusterIdentifier = z.infer<typeof DBClusterIdentifierSchema>

export const DeleteBlueGreenDeploymentRequestSchema = z
  .object({
    BlueGreenDeploymentIdentifier: z.intersection(
      BlueGreenDeploymentIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique identifier of the blue/green deployment to delete. This parameter isn't case-sensitive.</p> <p>Constraints: </p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>",
        }),
    ),
    DeleteTarget: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to delete the resources in the green environment. You can\'t specify this option if the blue/green deployment <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_BlueGreenDeployment.html">status</a> is <code>SWITCHOVER_COMPLETED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBlueGreenDeploymentRequest' })

export type DeleteBlueGreenDeploymentRequest = z.infer<
  typeof DeleteBlueGreenDeploymentRequestSchema
>

export const DeleteCustomDBEngineVersionMessageSchema = z
  .object({
    Engine: z.intersection(
      CustomEngineNameSchema,
      z
        .any()
        .meta({
          description:
            'The database engine. The only supported engines are <code>custom-oracle-ee</code> and <code>custom-oracle-ee-cdb</code>.',
        }),
    ),
    EngineVersion: z.intersection(
      CustomEngineVersionSchema,
      z
        .any()
        .meta({
          description:
            'The custom engine version (CEV) for your DB instance. This option is required for RDS Custom, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Amazon Web Services Region.',
        }),
    ),
  })
  .meta({ ref: 'DeleteCustomDBEngineVersionMessage' })

export type DeleteCustomDBEngineVersionMessage = z.infer<
  typeof DeleteCustomDBEngineVersionMessageSchema
>

export const DeleteDBClusterAutomatedBackupMessageSchema = z
  .object({
    DbClusterResourceId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The identifier for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
        }),
    ),
  })
  .meta({ ref: 'DeleteDBClusterAutomatedBackupMessage' })

export type DeleteDBClusterAutomatedBackupMessage = z.infer<
  typeof DeleteDBClusterAutomatedBackupMessageSchema
>

export const DeleteDBClusterEndpointMessageSchema = z
  .object({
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
  .meta({ ref: 'DeleteDBClusterEndpointMessage' })

export type DeleteDBClusterEndpointMessage = z.infer<typeof DeleteDBClusterEndpointMessageSchema>

export const DeleteDBClusterMessageSchema = z
  .object({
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
              "<p>A value that indicates whether to skip the creation of a final DB cluster snapshot before the DB cluster is deleted. If skip is specified, no DB cluster snapshot is created. If skip isn't specified, a DB cluster snapshot is created before the DB cluster is deleted. By default, skip isn't specified, and the DB cluster snapshot is created. By default, this parameter is disabled.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is disabled.</p> </note>",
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
              "<p>The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is disabled.</p> <note> <p>Specifying this parameter and also skipping the creation of a final DB cluster snapshot with the <code>SkipFinalShapshot</code> parameter results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DeleteAutomatedBackups: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "A value that indicates whether to remove automated backups immediately after the DB cluster is deleted. This parameter isn't case-sensitive. The default is to remove automated backups immediately after the DB cluster is deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBClusterMessage' })

export type DeleteDBClusterMessage = z.infer<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Can't be associated with any DB clusters.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBClusterParameterGroupMessage' })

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
            '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBClusterSnapshotMessage' })

export type DeleteDBClusterSnapshotMessage = z.infer<typeof DeleteDBClusterSnapshotMessageSchema>

export const DeleteDBInstanceAutomatedBackupMessageSchema = z
  .object({
    DbiResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    DBInstanceAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the automated backups to delete, for example, <code>arn:aws:rds:us-east-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Parameter input for the <code>DeleteDBInstanceAutomatedBackup</code> operation.',
  })
  .meta({ ref: 'DeleteDBInstanceAutomatedBackupMessage' })

export type DeleteDBInstanceAutomatedBackupMessage = z.infer<
  typeof DeleteDBInstanceAutomatedBackupMessageSchema
>

export const DeleteDBInstanceMessageSchema = z
  .object({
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
              "<p>A value that indicates whether to skip the creation of a final DB snapshot before deleting the instance. If you enable this parameter, RDS doesn't create a DB snapshot. If you don't enable this parameter, RDS creates a DB snapshot before the DB instance is deleted. By default, skip isn't enabled, and the DB snapshot is created.</p> <note> <p>If you don't enable this parameter, you must specify the <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>When a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, RDS can delete the instance only if you enable this parameter.</p> <p>If you delete a read replica or an RDS Custom instance, you must enable this setting.</p> <p>This setting is required for RDS Custom.</p>",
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
              "<p>The <code>DBSnapshotIdentifier</code> of the new <code>DBSnapshot</code> created when the <code>SkipFinalSnapshot</code> parameter is disabled.</p> <note> <p>If you enable this parameter and also enable SkipFinalShapshot, the command results in an error.</p> </note> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Can't be specified when deleting a read replica.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DeleteAutomatedBackups: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "A value that indicates whether to remove automated backups immediately after the DB instance is deleted. This parameter isn't case-sensitive. The default is to remove automated backups immediately after the DB instance is deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBInstanceMessage' })

export type DeleteDBInstanceMessage = z.infer<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBParameterGroupMessageSchema = z
  .object({
    DBParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Can't be associated with any DB instances</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBParameterGroupMessage' })

export type DeleteDBParameterGroupMessage = z.infer<typeof DeleteDBParameterGroupMessageSchema>

export const DeleteDBProxyEndpointRequestSchema = z
  .object({
    DBProxyEndpointName: z.intersection(
      DBProxyEndpointNameSchema,
      z.any().meta({ description: 'The name of the DB proxy endpoint to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteDBProxyEndpointRequest' })

export type DeleteDBProxyEndpointRequest = z.infer<typeof DeleteDBProxyEndpointRequestSchema>

export const DeleteDBProxyRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB proxy to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteDBProxyRequest' })

export type DeleteDBProxyRequest = z.infer<typeof DeleteDBProxyRequestSchema>

export const DeleteDBSecurityGroupMessageSchema = z
  .object({
    DBSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB security group to delete.</p> <note> <p>You can\'t delete the default DB security group.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can\'t end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Must not be "Default"</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBSecurityGroupMessage' })

export type DeleteDBSecurityGroupMessage = z.infer<typeof DeleteDBSecurityGroupMessageSchema>

export const DeleteDBSnapshotMessageSchema = z
  .object({
    DBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB snapshot identifier.</p> <p>Constraints: Must be the name of an existing DB snapshot in the <code>available</code> state.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBSnapshotMessage' })

export type DeleteDBSnapshotMessage = z.infer<typeof DeleteDBSnapshotMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mydbsubnetgroup</code> </p>",
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteDBSubnetGroupMessage' })

export type DeleteDBSubnetGroupMessage = z.infer<typeof DeleteDBSubnetGroupMessageSchema>

export const DeleteEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the RDS event notification subscription you want to delete.',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteEventSubscriptionMessage' })

export type DeleteEventSubscriptionMessage = z.infer<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The cluster identifier of the global database cluster being deleted.',
        }),
    ),
  })
  .meta({ ref: 'DeleteGlobalClusterMessage' })

export type DeleteGlobalClusterMessage = z.infer<typeof DeleteGlobalClusterMessageSchema>

export const DeleteOptionGroupMessageSchema = z
  .object({
    OptionGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the option group to be deleted.</p> <note> <p>You can't delete default option groups.</p> </note>",
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DeleteOptionGroupMessage' })

export type DeleteOptionGroupMessage = z.infer<typeof DeleteOptionGroupMessageSchema>

export const DeregisterDBProxyTargetsRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the <code>DBProxy</code> that is associated with the <code>DBProxyTargetGroup</code>.',
        }),
    ),
    TargetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the <code>DBProxyTargetGroup</code>.' }),
      )
      .exactOptional(),
    DBInstanceIdentifiers: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'One or more DB instance identifiers.' }),
      )
      .exactOptional(),
    DBClusterIdentifiers: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'One or more DB cluster identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeregisterDBProxyTargetsRequest' })

export type DeregisterDBProxyTargetsRequest = z.infer<typeof DeregisterDBProxyTargetsRequestSchema>

export const DescribeAccountAttributesMessageSchema = z
  .object({})
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeAccountAttributesMessage' })

export type DescribeAccountAttributesMessage = z.infer<
  typeof DescribeAccountAttributesMessageSchema
>

export const FilterListSchema = z
  .array(z.intersection(FilterSchema, z.any()))
  .meta({ ref: 'FilterList' })

export type FilterList = z.infer<typeof FilterListSchema>

export const MaxRecordsSchema = z.int().min(20).max(100).meta({ ref: 'MaxRecords' })

export type MaxRecords = z.infer<typeof MaxRecordsSchema>

export const DescribeBlueGreenDeploymentsRequestSchema = z
  .object({
    BlueGreenDeploymentIdentifier: z
      .intersection(
        BlueGreenDeploymentIdentifierSchema,
        z
          .any()
          .meta({
            description:
              "<p>The blue/green deployment identifier. If you specify this parameter, the response only includes information about the specific blue/green deployment. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>",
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
              '<p>A filter that specifies one or more blue/green deployments to describe.</p> <p>Valid Values:</p> <ul> <li> <p> <code>blue-green-deployment-identifier</code> - Accepts system-generated identifiers for blue/green deployments. The results list only includes information about the blue/green deployments with the specified identifiers.</p> </li> <li> <p> <code>blue-green-deployment-name</code> - Accepts user-supplied names for blue/green deployments. The results list only includes information about the blue/green deployments with the specified names.</p> </li> <li> <p> <code>source</code> - Accepts source databases for a blue/green deployment. The results list only includes information about the blue/green deployments with the specified source databases.</p> </li> <li> <p> <code>target</code> - Accepts target databases for a blue/green deployment. The results list only includes information about the blue/green deployments with the specified target databases.</p> </li> </ul>',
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
              'An optional pagination token provided by a previous <code>DescribeBlueGreenDeployments</code> request. If you specify this parameter, the response only includes records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Must be a minimum of 20.</p> </li> <li> <p>Can't exceed 100.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeBlueGreenDeploymentsRequest' })

export type DescribeBlueGreenDeploymentsRequest = z.infer<
  typeof DescribeBlueGreenDeploymentsRequestSchema
>

export const DescribeCertificatesMessageSchema = z
  .object({
    CertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user-supplied certificate identifier. If this parameter is specified, information for only the identified certificate is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing CertificateIdentifier.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeCertificatesMessage' })

export type DescribeCertificatesMessage = z.infer<typeof DescribeCertificatesMessageSchema>

export const DescribeDBClusterAutomatedBackupsMessageSchema = z
  .object({
    DbClusterResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the DB cluster that is the source of the automated backup. This parameter isn't case-sensitive.",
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
              "(Optional) The user-supplied DB cluster identifier. If this parameter is specified, it must match the identifier of an existing DB cluster. It returns information from the specific DB cluster's automated backup. This parameter isn't case-sensitive.",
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
              '<p>A filter that specifies which resources to return based on status.</p> <p>Supported filters are the following:</p> <ul> <li> <p> <code>status</code> </p> <ul> <li> <p> <code>retained</code> - Automated backups for deleted clusters and after backup replication is stopped.</p> </li> </ul> </li> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB cluster automated backups identified by these ARNs.</p> </li> <li> <p> <code>db-cluster-resource-id</code> - Accepts DB resource identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB cluster resources identified by these ARNs.</p> </li> </ul> <p>Returns all resources by default. The status for each resource is specified in the response.</p>',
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
              'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.',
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
              'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBClusterAutomatedBackupsMessage' })

export type DescribeDBClusterAutomatedBackupsMessage = z.infer<
  typeof DescribeDBClusterAutomatedBackupsMessageSchema
>

export const DescribeDBClusterBacktracksMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DB cluster identifier of the DB cluster to be described. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        }),
    ),
    BacktrackIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If specified, this value is the backtrack identifier of the backtrack to be described.</p> <p>Constraints:</p> <ul> <li> <p>Must contain a valid universally unique identifier (UUID). For more information about UUIDs, see <a href="https://en.wikipedia.org/wiki/Universally_unique_identifier">Universally unique identifier</a>.</p> </li> </ul> <p>Example: <code>123e4567-e89b-12d3-a456-426655440000</code> </p>',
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
              '<p>A filter that specifies one or more DB clusters to describe. Supported filters include the following:</p> <ul> <li> <p> <code>db-cluster-backtrack-id</code> - Accepts backtrack identifiers. The results list includes information about only the backtracks identified by these identifiers.</p> </li> <li> <p> <code>db-cluster-backtrack-status</code> - Accepts any of the following backtrack status values:</p> <ul> <li> <p> <code>applying</code> </p> </li> <li> <p> <code>completed</code> </p> </li> <li> <p> <code>failed</code> </p> </li> <li> <p> <code>pending</code> </p> </li> </ul> <p>The results list includes information about only the backtracks identified by these values.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterBacktracks</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClusterBacktracksMessage' })

export type DescribeDBClusterBacktracksMessage = z.infer<
  typeof DescribeDBClusterBacktracksMessageSchema
>

export const DescribeDBClusterEndpointsMessageSchema = z
  .object({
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
              'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>.',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBClusterEndpointsMessage' })

export type DescribeDBClusterEndpointsMessage = z.infer<
  typeof DescribeDBClusterEndpointsMessageSchema
>

export const DescribeDBClusterParameterGroupsMessageSchema = z
  .object({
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClusterParameterGroupsMessage' })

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
              'A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClusterParametersMessage' })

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
          description: 'The identifier for the DB cluster snapshot to describe the attributes for.',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClusterSnapshotAttributesMessage' })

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
              "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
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
              "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon RDS for my Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by enabling the <code>IncludeShared</code> parameter. You can include public DB cluster snapshots with these results by enabling the <code>IncludePublic</code> parameter.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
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
              '<p>A filter that specifies one or more DB cluster snapshots to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs).</p> </li> <li> <p> <code>db-cluster-snapshot-id</code> - Accepts DB cluster snapshot identifiers.</p> </li> <li> <p> <code>snapshot-type</code> - Accepts types of DB cluster snapshots.</p> </li> <li> <p> <code>engine</code> - Accepts names of database engines.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
              '<p>A value that indicates whether to include shared manual DB cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore. By default, these snapshots are not included.</p> <p>You can give an Amazon Web Services account permission to restore a manual DB cluster snapshot from another Amazon Web Services account by the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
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
              '<p>A value that indicates whether to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon Web Services account. By default, the public snapshots are not included.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
          }),
      )
      .exactOptional(),
    DbClusterResourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A specific DB cluster resource ID to describe.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClusterSnapshotsMessage' })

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
              "<p>The user-supplied DB cluster identifier or the Amazon Resource Name (ARN) of the DB cluster. If this parameter is specified, information for only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DB cluster identifier.</p> </li> </ul>",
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
              '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported Filters:</p> <ul> <li> <p> <code>clone-group-id</code> - Accepts clone group identifiers. The results list only includes information about the DB clusters associated with these clone groups.</p> </li> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-cluster-resource-id</code> - Accepts DB cluster resource identifiers. The results list will only include information about the DB clusters identified by these DB cluster resource identifiers.</p> </li> <li> <p> <code>domain</code> - Accepts Active Directory directory IDs. The results list only includes information about the DB clusters associated with these domains.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB clusters for these engines.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
              'Specifies whether the output includes information about clusters shared from other Amazon Web Services accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBClustersMessage' })

export type DescribeDBClustersMessage = z.infer<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The database engine to return.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>custom-oracle-ee</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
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
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filter that specifies one or more DB engine versions to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-parameter-group-family</code> - Accepts parameter groups family names. The results list only includes information about the DB engine versions for these parameter group families.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB engine versions for these engines.</p> </li> <li> <p> <code>engine-mode</code> - Accepts DB engine modes. The results list only includes information about the DB engine versions for these engine modes. Valid DB engine modes are the following:</p> <ul> <li> <p> <code>global</code> </p> </li> <li> <p> <code>multimaster</code> </p> </li> <li> <p> <code>parallelquery</code> </p> </li> <li> <p> <code>provisioned</code> </p> </li> <li> <p> <code>serverless</code> </p> </li> </ul> </li> <li> <p> <code>engine-version</code> - Accepts engine versions. The results list only includes information about the DB engine versions for these engine versions.</p> </li> <li> <p> <code>status</code> - Accepts engine version statuses. The results list only includes information about the DB engine versions for these statuses. Valid statuses are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>deprecated</code> </p> </li> </ul> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'A value that indicates whether only the default version of the specified engine or engine and major version combination is returned.',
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
              '<p>A value that indicates whether to list the supported character sets for each engine version.</p> <p>If this parameter is enabled and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.</p> <p>For RDS Custom, the default is not to list supported character sets. If you set <code>ListSupportedCharacterSets</code> to <code>true</code>, RDS Custom returns no results.</p>',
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
              '<p>A value that indicates whether to list the supported time zones for each engine version.</p> <p>If this parameter is enabled and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.</p> <p>For RDS Custom, the default is not to list supported time zones. If you set <code>ListSupportedTimezones</code> to <code>true</code>, RDS Custom returns no results.</p>',
          }),
      )
      .exactOptional(),
    IncludeAll: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "A value that indicates whether to include engine versions that aren't available in the list. The default is to list only available engine versions.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBEngineVersionsMessage' })

export type DescribeDBEngineVersionsMessage = z.infer<typeof DescribeDBEngineVersionsMessageSchema>

export const DescribeDBInstanceAutomatedBackupsMessageSchema = z
  .object({
    DbiResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the DB instance that is the source of the automated backup. This parameter isn't case-sensitive.",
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
              "(Optional) The user-supplied instance identifier. If this parameter is specified, it must match the identifier of an existing DB instance. It returns information from the specific DB instance's automated backup. This parameter isn't case-sensitive.",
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
              '<p>A filter that specifies which resources to return based on status.</p> <p>Supported filters are the following:</p> <ul> <li> <p> <code>status</code> </p> <ul> <li> <p> <code>active</code> - Automated backups for current instances.</p> </li> <li> <p> <code>creating</code> - Automated backups that are waiting for the first automated snapshot to be available.</p> </li> <li> <p> <code>retained</code> - Automated backups for deleted instances and after backup replication is stopped.</p> </li> </ul> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB instance automated backups identified by these ARNs.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts DB resource identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB instance resources identified by these ARNs.</p> </li> </ul> <p>Returns all resources by default. The status for each resource is specified in the response.</p>',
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
              'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.',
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
              'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    DBInstanceAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the replicated automated backups, for example, <code>arn:aws:rds:us-east-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Parameter input for DescribeDBInstanceAutomatedBackups.' })
  .meta({ ref: 'DescribeDBInstanceAutomatedBackupsMessage' })

export type DescribeDBInstanceAutomatedBackupsMessage = z.infer<
  typeof DescribeDBInstanceAutomatedBackupsMessageSchema
>

export const DescribeDBInstancesMessageSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The user-supplied instance identifier or the Amazon Resource Name (ARN) of the DB instance. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DB instance.</p> </li> </ul>",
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
              '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported Filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance Amazon Resource Names (ARNs). The results list only includes information about the DB instances identified by these ARNs.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts DB instance resource identifiers. The results list only includes information about the DB instances identified by these DB instance resource identifiers.</p> </li> <li> <p> <code>domain</code> - Accepts Active Directory directory IDs. The results list only includes information about the DB instances associated with these domains.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB instances for these engines.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBInstancesMessage' })

export type DescribeDBInstancesMessage = z.infer<typeof DescribeDBInstancesMessageSchema>

export const DescribeDBLogFilesMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The customer-assigned name of the DB instance that contains the log files you want to list.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        }),
    ),
    FilenameContains: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the available log files for log file names that contain the specified string.',
          }),
      )
      .exactOptional(),
    FileLastWritten: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Filters the available log files for files written since the specified date, in POSIX timestamp format with milliseconds.',
          }),
      )
      .exactOptional(),
    FileSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Filters the available log files for files larger than the specified size.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a pagination token called a marker is included in the response so you can retrieve the remaining results.',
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
              'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to MaxRecords.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBLogFilesMessage' })

export type DescribeDBLogFilesMessage = z.infer<typeof DescribeDBLogFilesMessageSchema>

export const DescribeDBParameterGroupsMessageSchema = z
  .object({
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBParameterGroupsMessage' })

export type DescribeDBParameterGroupsMessage = z.infer<
  typeof DescribeDBParameterGroupsMessageSchema
>

export const DescribeDBParametersMessageSchema = z
  .object({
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ ref: 'DescribeDBParametersMessage' })

export type DescribeDBParametersMessage = z.infer<typeof DescribeDBParametersMessageSchema>

export const DescribeDBProxiesRequestSchema = z
  .object({
    DBProxyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the DB proxy. If you omit this parameter, the output includes information about all DB proxies owned by your Amazon Web Services account ID.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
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
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBProxiesRequest' })

export type DescribeDBProxiesRequest = z.infer<typeof DescribeDBProxiesRequestSchema>

export const DescribeDBProxyEndpointsRequestSchema = z
  .object({
    DBProxyName: z
      .intersection(
        DBProxyNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the DB proxy whose endpoints you want to describe. If you omit this parameter, the output includes information about all DB proxy endpoints associated with all your DB proxies.',
          }),
      )
      .exactOptional(),
    DBProxyEndpointName: z
      .intersection(
        DBProxyEndpointNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a DB proxy endpoint to describe. If you omit this parameter, the output includes information about all DB proxy endpoints associated with the specified proxy.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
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
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBProxyEndpointsRequest' })

export type DescribeDBProxyEndpointsRequest = z.infer<typeof DescribeDBProxyEndpointsRequestSchema>

export const DescribeDBProxyTargetGroupsRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the <code>DBProxy</code> associated with the target group.',
        }),
    ),
    TargetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the <code>DBProxyTargetGroup</code> to describe.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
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
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBProxyTargetGroupsRequest' })

export type DescribeDBProxyTargetGroupsRequest = z.infer<
  typeof DescribeDBProxyTargetGroupsRequestSchema
>

export const DescribeDBProxyTargetsRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of the <code>DBProxyTarget</code> to describe.' }),
    ),
    TargetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the <code>DBProxyTargetGroup</code> to describe.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'This parameter is not currently supported.' }),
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
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDBProxyTargetsRequest' })

export type DescribeDBProxyTargetsRequest = z.infer<typeof DescribeDBProxyTargetsRequestSchema>

export const DescribeDBSecurityGroupsMessageSchema = z
  .object({
    DBSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB security group to return details for.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBSecurityGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBSecurityGroupsMessage' })

export type DescribeDBSecurityGroupsMessage = z.infer<typeof DescribeDBSecurityGroupsMessageSchema>

export const DescribeDBSnapshotAttributesMessageSchema = z
  .object({
    DBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the DB snapshot to describe the attributes for.',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBSnapshotAttributesMessage' })

export type DescribeDBSnapshotAttributesMessage = z.infer<
  typeof DescribeDBSnapshotAttributesMessageSchema
>

export const DescribeDBSnapshotsMessageSchema = z
  .object({
    DBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the DB instance to retrieve the list of DB snapshots for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A specific DB snapshot identifier to describe. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>',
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
              "<p>The type of snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB snapshots that have been automatically taken by Amazon RDS for my Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all DB snapshots that have been taken by my Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB snapshots that have been shared to my Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all DB snapshots that have been marked as public.</p> </li> <li> <p> <code>awsbackup</code> - Return the DB snapshots managed by the Amazon Web Services Backup service.</p> <p>For information about Amazon Web Services Backup, see the <a href=\"https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html\"> <i>Amazon Web Services Backup Developer Guide.</i> </a> </p> <p>The <code>awsbackup</code> type does not apply to Aurora.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual snapshots are returned. Shared and public DB snapshots are not included in the returned results by default. You can include shared snapshots with these results by enabling the <code>IncludeShared</code> parameter. You can include public snapshots with these results by enabling the <code>IncludePublic</code> parameter.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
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
              '<p>A filter that specifies one or more DB snapshots to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance Amazon Resource Names (ARNs).</p> </li> <li> <p> <code>db-snapshot-id</code> - Accepts DB snapshot identifiers.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts identifiers of source DB instances.</p> </li> <li> <p> <code>snapshot-type</code> - Accepts types of DB snapshots.</p> </li> <li> <p> <code>engine</code> - Accepts names of database engines.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeDBSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
              "<p>A value that indicates whether to include shared manual DB cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore. By default, these snapshots are not included.</p> <p>You can give an Amazon Web Services account permission to restore a manual DB snapshot from another Amazon Web Services account by using the <code>ModifyDBSnapshotAttribute</code> API action.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>A value that indicates whether to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon Web Services account. By default, the public snapshots are not included.</p> <p>You can share a manual DB snapshot as public by using the <a>ModifyDBSnapshotAttribute</a> API.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    DbiResourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A specific DB resource ID to describe.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBSnapshotsMessage' })

export type DescribeDBSnapshotsMessage = z.infer<typeof DescribeDBSnapshotsMessageSchema>

export const DescribeDBSubnetGroupsMessageSchema = z
  .object({
    DBSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DB subnet group to return details for.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeDBSubnetGroupsMessage' })

export type DescribeDBSubnetGroupsMessage = z.infer<typeof DescribeDBSubnetGroupsMessageSchema>

export const DescribeEngineDefaultClusterParametersMessageSchema = z
  .object({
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeEngineDefaultClusterParametersMessage' })

export type DescribeEngineDefaultClusterParametersMessage = z.infer<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = z
  .object({
    DBParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB parameter group family.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql5.7</code> </p> </li> <li> <p> <code>aurora-mysql8.0</code> </p> </li> <li> <p> <code>aurora-postgresql10</code> </p> </li> <li> <p> <code>aurora-postgresql11</code> </p> </li> <li> <p> <code>aurora-postgresql12</code> </p> </li> <li> <p> <code>aurora-postgresql13</code> </p> </li> <li> <p> <code>aurora-postgresql14</code> </p> </li> <li> <p> <code>custom-oracle-ee-19</code> </p> </li> <li> <p> <code>mariadb10.2</code> </p> </li> <li> <p> <code>mariadb10.3</code> </p> </li> <li> <p> <code>mariadb10.4</code> </p> </li> <li> <p> <code>mariadb10.5</code> </p> </li> <li> <p> <code>mariadb10.6</code> </p> </li> <li> <p> <code>mysql5.7</code> </p> </li> <li> <p> <code>mysql8.0</code> </p> </li> <li> <p> <code>oracle-ee-19</code> </p> </li> <li> <p> <code>oracle-ee-cdb-19</code> </p> </li> <li> <p> <code>oracle-ee-cdb-21</code> </p> </li> <li> <p> <code>oracle-se2-19</code> </p> </li> <li> <p> <code>oracle-se2-cdb-19</code> </p> </li> <li> <p> <code>oracle-se2-cdb-21</code> </p> </li> <li> <p> <code>postgres10</code> </p> </li> <li> <p> <code>postgres11</code> </p> </li> <li> <p> <code>postgres12</code> </p> </li> <li> <p> <code>postgres13</code> </p> </li> <li> <p> <code>postgres14</code> </p> </li> <li> <p> <code>sqlserver-ee-11.0</code> </p> </li> <li> <p> <code>sqlserver-ee-12.0</code> </p> </li> <li> <p> <code>sqlserver-ee-13.0</code> </p> </li> <li> <p> <code>sqlserver-ee-14.0</code> </p> </li> <li> <p> <code>sqlserver-ee-15.0</code> </p> </li> <li> <p> <code>sqlserver-ex-11.0</code> </p> </li> <li> <p> <code>sqlserver-ex-12.0</code> </p> </li> <li> <p> <code>sqlserver-ex-13.0</code> </p> </li> <li> <p> <code>sqlserver-ex-14.0</code> </p> </li> <li> <p> <code>sqlserver-ex-15.0</code> </p> </li> <li> <p> <code>sqlserver-se-11.0</code> </p> </li> <li> <p> <code>sqlserver-se-12.0</code> </p> </li> <li> <p> <code>sqlserver-se-13.0</code> </p> </li> <li> <p> <code>sqlserver-se-14.0</code> </p> </li> <li> <p> <code>sqlserver-se-15.0</code> </p> </li> <li> <p> <code>sqlserver-web-11.0</code> </p> </li> <li> <p> <code>sqlserver-web-12.0</code> </p> </li> <li> <p> <code>sqlserver-web-13.0</code> </p> </li> <li> <p> <code>sqlserver-web-14.0</code> </p> </li> <li> <p> <code>sqlserver-web-15.0</code> </p> </li> </ul>',
        }),
    ),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeEngineDefaultParametersMessage' })

export type DescribeEngineDefaultParametersMessage = z.infer<
  typeof DescribeEngineDefaultParametersMessageSchema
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
              '<p>The type of source that is generating the events. For RDS Proxy events, specify <code>db-proxy</code>.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeEventCategoriesMessage' })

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
              'The name of the RDS event notification subscription you want to describe.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeEventSubscriptionsMessage' })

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
              "<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is supplied, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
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
              '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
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
              '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeEventsMessage' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const DescribeExportTasksMessageSchema = z
  .object({
    ExportTaskIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the snapshot or cluster export task to be described.',
          }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.',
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
              '<p>Filters specify one or more snapshot or cluster exports to describe. The filters are specified as name-value pairs that define what to include in the output. Filter names and values are case-sensitive.</p> <p>Supported filters include the following:</p> <ul> <li> <p> <code>export-task-identifier</code> - An identifier for the snapshot or cluster export task.</p> </li> <li> <p> <code>s3-bucket</code> - The Amazon S3 bucket the data is exported to.</p> </li> <li> <p> <code>source-arn</code> - The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.</p> </li> <li> <p> <code>status</code> - The status of the export task. Must be lowercase. Valid statuses are the following:</p> <ul> <li> <p> <code>canceled</code> </p> </li> <li> <p> <code>canceling</code> </p> </li> <li> <p> <code>complete</code> </p> </li> <li> <p> <code>failed</code> </p> </li> <li> <p> <code>in_progress</code> </p> </li> <li> <p> <code>starting</code> </p> </li> </ul> </li> </ul>',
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
              'An optional pagination token provided by a previous <code>DescribeExportTasks</code> request. If you specify this parameter, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        MaxRecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified value, a pagination token called a marker is included in the response. You can use the marker in a later <code>DescribeExportTasks</code> request to retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        ExportSourceTypeSchema,
        z.any().meta({ description: 'The type of source for the export.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeExportTasksMessage' })

export type DescribeExportTasksMessage = z.infer<typeof DescribeExportTasksMessageSchema>

export const DescribeGlobalClustersMessageSchema = z
  .object({
    GlobalClusterIdentifier: z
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
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ ref: 'DescribeGlobalClustersMessage' })

export type DescribeGlobalClustersMessage = z.infer<typeof DescribeGlobalClustersMessageSchema>

export const DescribeOptionGroupOptionsMessageSchema = z
  .object({
    EngineName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A required parameter. Options available for the given engine name are described.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        }),
    ),
    MajorEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If specified, filters the results to include only options for the specified major engine version.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeOptionGroupOptionsMessage' })

export type DescribeOptionGroupOptionsMessage = z.infer<
  typeof DescribeOptionGroupOptionsMessageSchema
>

export const DescribeOptionGroupsMessageSchema = z
  .object({
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name of the option group to describe. Can't be supplied together with EngineName or MajorEngineVersion.",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous DescribeOptionGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters the list of option groups to only include groups associated with a specific database engine.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MajorEngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of option groups to only include groups associated with a specific database engine version. If specified, then EngineName must also be specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeOptionGroupsMessage' })

export type DescribeOptionGroupsMessage = z.infer<typeof DescribeOptionGroupsMessageSchema>

export const DescribeOrderableDBInstanceOptionsMessageSchema = z
  .object({
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the engine to retrieve DB instance options for.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>custom-oracle-ee</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        }),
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
              '<p>The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.</p> <p>RDS Custom supports only the BYOL licensing model.</p>',
          }),
      )
      .exactOptional(),
    AvailabilityZoneGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Availability Zone group associated with a Local Zone. Specify this parameter to retrieve available offerings for the Local Zones in the group.</p> <p>Omit this parameter to show the available offerings in the specified Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              '<p>A value that indicates whether to show only VPC or non-VPC offerings. RDS Custom supports only VPC offerings.</p> <p>RDS Custom supports only VPC offerings. If you describe non-VPC offerings for RDS Custom, the output shows VPC offerings.</p>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 10000.</p>',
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
              'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeOrderableDBInstanceOptionsMessage' })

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
              '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list only includes pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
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
              'An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribePendingMaintenanceActionsMessage' })

export type DescribePendingMaintenanceActionsMessage = z.infer<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const DescribeReservedDBInstancesMessageSchema = z
  .object({
    ReservedDBInstanceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reserved DB instance identifier filter value. Specify this parameter to show only the reservation that matches the specified reservation ID.',
          }),
      )
      .exactOptional(),
    ReservedDBInstancesOfferingId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The offering identifier filter value. Specify this parameter to show only purchased reservations matching the specified offering identifier.',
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
              'The DB instance class filter value. Specify this parameter to show only those reservations matching the specified DB instances class.',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The duration filter value, specified in years or seconds. Specify this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The product description filter value. Specify this parameter to show only those reservations matching the specified product description.',
          }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering type filter value. Specify this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Partial Upfront" | "All Upfront" | "No Upfront" </code> </p>',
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
              'A value that indicates whether to show only those reservations that support Multi-AZ.',
          }),
      )
      .exactOptional(),
    LeaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lease identifier filter value. Specify this parameter to show only the reservation that matches the specified lease ID.</p> <note> <p>Amazon Web Services Support might request the lease ID for an issue related to a reserved DB instance.</p> </note>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeReservedDBInstancesMessage' })

export type DescribeReservedDBInstancesMessage = z.infer<
  typeof DescribeReservedDBInstancesMessageSchema
>

export const DescribeReservedDBInstancesOfferingsMessageSchema = z
  .object({
    ReservedDBInstancesOfferingId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering identifier filter value. Specify this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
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
    Duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Duration filter value, specified in years or seconds. Specify this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Product description filter value. Specify this parameter to show only the available offerings that contain the specified product description.</p> <note> <p>The results show offerings that partially match the filter value.</p> </note>',
          }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offering type filter value. Specify this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Partial Upfront" | "All Upfront" | "No Upfront" </code> </p>',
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
              'A value that indicates whether to show only those reservations that support Multi-AZ.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeReservedDBInstancesOfferingsMessage' })

export type DescribeReservedDBInstancesOfferingsMessage = z.infer<
  typeof DescribeReservedDBInstancesOfferingsMessageSchema
>

export const DescribeSourceRegionsMessageSchema = z
  .object({
    RegionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source Amazon Web Services Region name. For example, <code>us-east-1</code>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid Amazon Web Services Region name.</p> </li> </ul>',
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
              '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
              'An optional pagination token provided by a previous <code>DescribeSourceRegions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeSourceRegionsMessage' })

export type DescribeSourceRegionsMessage = z.infer<typeof DescribeSourceRegionsMessageSchema>

export const DescribeValidDBInstanceModificationsMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The customer identifier or the ARN of your DB instance.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DescribeValidDBInstanceModificationsMessage' })

export type DescribeValidDBInstanceModificationsMessage = z.infer<
  typeof DescribeValidDBInstanceModificationsMessageSchema
>

export const DownloadDBLogFilePortionMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The customer-assigned name of the DB instance that contains the log files you want to list.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        }),
    ),
    LogFileName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the log file to be downloaded.' }),
    ),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token provided in the previous request or "0". If the Marker parameter is specified the response includes only records beyond the marker until the end of the file or up to NumberOfLines.',
          }),
      )
      .exactOptional(),
    NumberOfLines: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of lines to download. If the number of lines specified results in a file over 1 MB in size, the file is truncated at 1 MB in size.</p> <p>If the NumberOfLines parameter is specified, then the block of lines returned can be from the beginning or the end of the log file, depending on the value of the Marker parameter.</p> <ul> <li> <p>If neither Marker or NumberOfLines are specified, the entire log file is returned up to a maximum of 10000 lines, starting with the most recent log entries first.</p> </li> <li> <p>If NumberOfLines is specified and Marker isn\'t specified, then the most recent lines from the end of the log file are returned.</p> </li> <li> <p>If Marker is specified as "0", then the specified number of lines from the beginning of the log file are returned.</p> </li> <li> <p>You can download the log file in blocks of lines by specifying the size of the block using the NumberOfLines parameter, and by specifying a value of "0" for the Marker parameter in your first request. Include the Marker value returned in the response as the Marker value for the next request, continuing until the AdditionalDataPending response element returns false.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'DownloadDBLogFilePortionMessage' })

export type DownloadDBLogFilePortionMessage = z.infer<typeof DownloadDBLogFilePortionMessageSchema>

export const FailoverDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A DB cluster identifier to force a failover for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>",
        }),
    ),
    TargetDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the DB instance to promote to the primary DB instance.</p> <p>Specify the DB instance identifier for an Aurora Replica or a Multi-AZ readable standby in the DB cluster, for example <code>mydbcluster-replica1</code>.</p> <p>This setting isn't supported for RDS for MySQL Multi-AZ DB clusters.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'FailoverDBClusterMessage' })

export type FailoverDBClusterMessage = z.infer<typeof FailoverDBClusterMessageSchema>

export const GlobalClusterIdentifierSchema = z
  .string()
  .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
  .min(1)
  .max(255)
  .meta({ ref: 'GlobalClusterIdentifier' })

export type GlobalClusterIdentifier = z.infer<typeof GlobalClusterIdentifierSchema>

export const FailoverGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z.intersection(
      GlobalClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "<p>Identifier of the Aurora global database (<a>GlobalCluster</a>) that should be failed over. The identifier is the unique key assigned by the user when the Aurora global database was created. In other words, it's the name of the Aurora global database that you want to fail over.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <a>GlobalCluster</a> (Aurora global database).</p> </li> </ul>",
        }),
    ),
    TargetDbClusterIdentifier: z.intersection(
      DBClusterIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'Identifier of the secondary Aurora DB cluster that you want to promote to primary for the Aurora global database (<a>GlobalCluster</a>.) Use the Amazon Resource Name (ARN) for the identifier so that Aurora can locate the cluster in its Amazon Web Services Region.',
        }),
    ),
  })
  .meta({ ref: 'FailoverGlobalClusterMessage' })

export type FailoverGlobalClusterMessage = z.infer<typeof FailoverGlobalClusterMessageSchema>

export const KeyListSchema = z.array(StringSchema).meta({ ref: 'KeyList' })

export type KeyList = z.infer<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon RDS resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.',
        }),
    ),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: "This parameter isn't currently supported." }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ListTagsForResourceMessage' })

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const ModifyActivityStreamRequestSchema = z
  .object({
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the RDS for Oracle or Microsoft SQL Server DB instance. For example, <code>arn:aws:rds:us-east-1:12345667890:instance:my-orcl-db</code>.',
          }),
      )
      .exactOptional(),
    AuditPolicyState: z
      .intersection(
        AuditPolicyStateSchema,
        z
          .any()
          .meta({
            description:
              'The audit policy state. When a policy is unlocked, it is read/write. When it is locked, it is read-only. You can edit your audit policy only when the activity stream is unlocked or stopped.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyActivityStreamRequest' })

export type ModifyActivityStreamRequest = z.infer<typeof ModifyActivityStreamRequestSchema>

export const ModifyCertificatesMessageSchema = z
  .object({
    CertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new default certificate identifier to override the current one with.</p> <p>To determine the valid values, use the <code>describe-certificates</code> CLI command or the <code>DescribeCertificates</code> API operation.</p>',
          }),
      )
      .exactOptional(),
    RemoveCustomerOverride: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to remove the override for the default certificate. If the override is removed, the default certificate is the system default.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyCertificatesMessage' })

export type ModifyCertificatesMessage = z.infer<typeof ModifyCertificatesMessageSchema>

export const ModifyCurrentDBClusterCapacityMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DB cluster identifier for the cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster.</p> </li> </ul>",
        }),
    ),
    Capacity: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB cluster capacity.</p> <p>When you change the capacity of a paused Aurora Serverless v1 DB cluster, it automatically resumes.</p> <p>Constraints:</p> <ul> <li> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> </li> <li> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SecondsBeforeTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 10 and 600 seconds.</p>',
          }),
      )
      .exactOptional(),
    TimeoutAction: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code>, the default, sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code> ignores the capacity change if a scaling point isn't found in the timeout period.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyCurrentDBClusterCapacityMessage' })

export type ModifyCurrentDBClusterCapacityMessage = z.infer<
  typeof ModifyCurrentDBClusterCapacityMessageSchema
>

export const ModifyCustomDBEngineVersionMessageSchema = z
  .object({
    Engine: z.intersection(
      CustomEngineNameSchema,
      z
        .any()
        .meta({
          description:
            'The DB engine. The only supported values are <code>custom-oracle-ee</code> and <code>custom-oracle-ee-cdb</code>.',
        }),
    ),
    EngineVersion: z.intersection(
      CustomEngineVersionSchema,
      z
        .any()
        .meta({
          description:
            'The custom engine version (CEV) that you want to modify. This option is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Amazon Web Services Region.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional description of your CEV.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CustomEngineVersionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The availability status to be assigned to the CEV. Valid values are as follows:</p> <dl> <dt>available</dt> <dd> <p>You can use this CEV to create a new RDS Custom DB instance.</p> </dd> <dt>inactive</dt> <dd> <p>You can create a new RDS Custom instance by restoring a DB snapshot with this CEV. You can't patch or create new instances with this CEV.</p> </dd> </dl> <p>You can change any status to any status. A typical reason to change status is to prevent the accidental use of a CEV, or to make a deprecated CEV eligible for use again. For example, you might change the status of your CEV from <code>available</code> to <code>inactive</code>, and from <code>inactive</code> back to <code>available</code>. To change the availability status of the CEV, it must not currently be in use by an RDS Custom instance, snapshot, or automated backup.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyCustomDBEngineVersionMessage' })

export type ModifyCustomDBEngineVersionMessage = z.infer<
  typeof ModifyCustomDBEngineVersionMessageSchema
>

export const ModifyDBClusterEndpointMessageSchema = z
  .object({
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
  .meta({ ref: 'ModifyDBClusterEndpointMessage' })

export type ModifyDBClusterEndpointMessage = z.infer<typeof ModifyDBClusterEndpointMessageSchema>

export const ModifyDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DB cluster identifier for the cluster being modified. This parameter isn't case-sensitive.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster.</p> </li> </ul>",
        }),
    ),
    NewDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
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
              '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is disabled, changes to the DB cluster are applied during the next maintenance window.</p> <p>Most modifications can be applied immediately or during the next scheduled maintenance window. Some modifications, such as turning on deletion protection and changing the master password, are applied immediately—regardless of when you choose to apply them.</p> <p>By default, this parameter is disabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The number of days for which automated backups are retained. Specify a minimum value of <code>1</code>.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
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
              '<p>The name of the DB cluster parameter group to use for the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>A list of EC2 VPC security groups to associate with this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The port number on which the DB cluster accepts connections.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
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
              '<p>The new password for the master database user.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can contain any printable ASCII character except "/", """, or "@".</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The option group to associate the DB cluster with.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred DB Cluster Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Days must be one of <code>Mon | Tue | Wed | Thu | Fri | Sat | Sun</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target backtrack window, in seconds. To disable backtracking, set this value to <code>0</code>.</p> <p>Valid for Cluster Type: Aurora MySQL DB clusters only</p> <p>Default: <code>0</code> </p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>Aurora MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>Aurora PostgreSQL - <code>postgresql</code> </p> </li> <li> <p>RDS for MySQL - <code>error | general | slowquery</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch"> Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
              '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>If the cluster that you\'re modifying has one or more read replicas, all replicas must be running an engine version that\'s the same or later than the version you specify.</p> <p>To list all of the available engine versions for Aurora MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              "<p>Specifies whether major version upgrades are allowed.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>You must allow major version upgrades when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> </li> </ul>",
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
              "<p>The name of the DB parameter group to apply to all instances of the DB cluster.</p> <note> <p>When you apply a parameter group using the <code>DBInstanceParameterGroupName</code> parameter, the DB cluster isn't rebooted automatically. Also, parameter changes are applied immediately rather than during the next maintenance window.</p> </note> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as this DB cluster.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter for a major version upgrade only.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Active Directory directory ID to move the DB cluster to. Specify <code>none</code> to remove the cluster from its current domain. The domain must be created prior to this operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              '<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    ScalingConfiguration: z
      .intersection(
        ScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scaling properties of the DB cluster. You can only modify scaling properties for DB clusters in <code>serverless</code> DB engine mode.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              "<p>Specifies whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    EnableHttpEndpoint: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable the HTTP endpoint for an Aurora Serverless v1 DB cluster. By default, the HTTP endpoint is disabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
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
              '<p>Specifies whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    EnableGlobalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.</p> <p>You can set this value only on Aurora DB clusters that are members of an Aurora global database. With this parameter enabled, a secondary cluster can forward writes to the current primary cluster, and the resulting changes are replicated back to this cluster. For the primary DB cluster of an Aurora global database, this value is used immediately if the primary is demoted by a global cluster API operation, but it does nothing until then.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    DBClusterInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example <code>db.m6gd.xlarge</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html"> DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage type to associate with the DB cluster.</p> <p>For information on storage types for Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html#aurora-storage-type">Storage configurations for Amazon Aurora DB clusters</a>. For information on storage types for Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/create-multi-az-db-cluster.html#create-multi-az-db-cluster-settings">Settings for creating Multi-AZ DB clusters</a>.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora | aurora-iopt1</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul> <p>Default:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul>',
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
              '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>Must be a multiple between .5 and 50 of the storage amount for the DB cluster.</p> </li> </ul>',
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
              '<p>Specifies whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, also set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>',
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
              '<p>The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs. An example is <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              '<p>Specifies whether to turn on Performance Insights for the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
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
              "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>",
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS issues an error.</p>",
          }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB cluster.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>If the DB cluster doesn\'t manage the master user password with Amazon Web Services Secrets Manager, you can turn on this management. In this case, you can\'t specify <code>MasterUserPassword</code>.</p> <p>If the DB cluster already manages the master user password with Amazon Web Services Secrets Manager, and you specify that the master user password is not managed with Amazon Web Services Secrets Manager, then you must specify <code>MasterUserPassword</code>. In this case, RDS deletes the secret and uses the new password for the master user specified by <code>MasterUserPassword</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    RotateMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster. The secret value contains the updated password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>You must apply the change immediately when rotating the master user password.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if both of the following conditions are met:</p> <ul> <li> <p>The DB cluster doesn't manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If the DB cluster already manages the master user password in Amazon Web Services Secrets Manager, you can't change the KMS key that is used to encrypt the secret.</p> </li> <li> <p>You are turning on <code>ManageMasterUserPassword</code> to manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If you are turning on <code>ManageMasterUserPassword</code> and don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> </li> </ul> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <note> <p>The DB engine mode can be modified only from <code>serverless</code> to <code>provisioned</code>.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    AllowEngineModeChange: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether engine mode changes from <code>serverless</code> to <code>provisioned</code> are allowed.</p> <p>Valid for Cluster Type: Aurora Serverless v1 DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>You must allow engine mode changes when specifying a different value for the <code>EngineMode</code> parameter from the DB cluster's current engine mode.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    EnableLocalWriteForwarding: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether read replicas can forward write operations to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBClusterMessage' })

export type ModifyDBClusterMessage = z.infer<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = z
  .object({
    DBClusterParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB cluster parameter group to modify.' }),
    ),
    Parameters: z.intersection(
      ParametersListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of parameters in the DB cluster parameter group to modify.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the <code>immediate</code> value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters.</p> <p>When the application method is <code>immediate</code>, changes to dynamic parameters are applied immediately to the DB clusters associated with the parameter group. When the application method is <code>pending-reboot</code>, changes to dynamic and static parameters are applied after a reboot without failover to the DB clusters associated with the parameter group.</p> </note>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBClusterParameterGroupMessage' })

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
          description: 'The identifier for the DB cluster snapshot to modify the attributes for.',
        }),
    ),
    AttributeName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p> <note> <p>To view the list of attributes available to modify, use the <a>DescribeDBClusterSnapshotAttributes</a> API operation.</p> </note>',
        }),
    ),
    ValuesToAdd: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon Web Services account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon Web Services account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p>",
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
              '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon Web Services account identifiers, or <code>all</code> to remove authorization for any Amazon Web Services account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBClusterSnapshotAttributeMessage' })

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
            '<p>The identifier of DB instance to modify. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB instance.</p> </li> </ul>',
        }),
    ),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new amount of storage in gibibytes (GiB) to allocate for the DB instance.</p> <p>For RDS for MariaDB, RDS for MySQL, RDS for Oracle, and RDS for PostgreSQL, the value supplied must be at least 10% greater than the current value. Values that are not at least 10% greater than the existing value are rounded up so that they are 10% greater than the current value.</p> <p>For the valid values for allocated storage for each engine, see <code>CreateDBInstance</code>.</p>',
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
              '<p>The new compute and memory capacity of the DB instance, for example <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.DBInstanceClass.html">Aurora DB instance classes</a> in the <i>Amazon Aurora User Guide</i>. For RDS Custom, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits.html#custom-reqs-limits.instances">DB instance class support for RDS Custom for Oracle</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits-MS.html#custom-reqs-limits.instancesMS"> DB instance class support for RDS Custom for SQL Server</a>.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless you specify <code>ApplyImmediately</code> in your request. </p> <p>Default: Uses existing setting</p>',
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
              '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC. If your DB instance isn\'t in a VPC, you can also use this parameter to move your DB instance into a VPC. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html#USER_VPC.Non-VPC2VPC">Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you enable <code>ApplyImmediately</code>.</p> <p>This parameter doesn\'t apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DB subnet group.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
              "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DB security groups.</p> </li> </ul>",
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
              "<p>A list of Amazon EC2 VPC security groups to associate with this DB instance. This change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VPC security group IDs.</p> </li> </ul>",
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
              '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance. By default, this parameter is disabled.</p> <p>If this parameter is disabled, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot. Review the table of parameters in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.DBInstance.Modifying.html">Modifying a DB Instance</a> in the <i>Amazon RDS User Guide</i> to see the impact of enabling or disabling <code>ApplyImmediately</code> for each modified parameter and to determine when the changes are applied.</p>',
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
              '<p>The new password for the master user.</p> <p>Changing this parameter doesn\'t result in an outage and the change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response.</p> <note> <p>Amazon RDS API operations never return the password, so this action provides a way to regain access to a primary instance user if the password is lost. This includes restoring privileges that might have been accidentally revoked.</p> </note> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The password for the master user is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> <li> <p>Can include any printable ASCII character except "/", """, or "@".</p> </li> </ul> <p>Length Constraints:</p> <ul> <li> <p>RDS for MariaDB - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Microsoft SQL Server - Must contain from 8 to 128 characters.</p> </li> <li> <p>RDS for MySQL - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Oracle - Must contain from 8 to 30 characters.</p> </li> <li> <p>RDS for PostgreSQL - Must contain from 8 to 128 characters.</p> </li> </ul>',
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
              "<p>The name of the DB parameter group to apply to the DB instance.</p> <p>Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. In this case, the DB instance isn't rebooted automatically, and the parameter changes aren't applied during the next maintenance window. However, if you modify dynamic parameters in the newly associated DB parameter group, these changes are applied immediately without a reboot.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same DB parameter group family as the DB instance.</p> </li> </ul>",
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
              "<p>The number of days to retain automated backups. Setting this parameter to a positive number enables backups. Setting this parameter to 0 disables automated backups.</p> <note> <p>Enabling and disabling backups can result in a brief I/O suspension that lasts from a few seconds to a few minutes, depending on the size and class of your DB instance.</p> </note> <p>These changes are applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request. If you change the parameter from one non-zero value to another non-zero value, the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The retention period for automated backups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.</p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> <li> <p>Can't be set to 0 for an RDS Custom for Oracle DB instance.</p> </li> </ul>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code> parameter. Changing this parameter doesn\'t result in an outage and the change is asynchronously applied as soon as possible. The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The weekly time range during which system maintenance can occur, which might result in an outage. Changing this parameter doesn\'t result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter causes a reboot of the DB instance. If you change this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>The day values must be <code>mon | tue | wed | thu | fri | sat | sun</code>. </p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              "<p>Specifies whether the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              "<p>The version number of the database engine to upgrade to. Changing this parameter results in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>For major version upgrades, if a nondefault DB parameter group is currently in use, a new DB parameter group in the DB parameter group family for the new engine version must be specified. The new DB parameter group can be the default for that DB parameter group family.</p> <p>If you specify only a major version, Amazon RDS updates the DB instance to the default minor version if the current minor version is lower. For information about valid engine versions, see <code>CreateDBInstance</code>, or call <code>DescribeDBEngineVersions</code>.</p> <p>If the instance that you're modifying is acting as a read replica, the engine version that you specify must be the same or higher than the version that the source DB instance or cluster is running.</p> <p>In RDS Custom for Oracle, this parameter is supported for read replicas only if they are in the <code>PATCH_DB_FAILURE</code> lifecycle.</p>",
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
              "<p>Specifies whether major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Major version upgrades must be allowed when specifying a value for the <code>EngineVersion</code> parameter that's a different major version than the DB instance's current version.</p> </li> </ul>",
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
              "<p>Specifies whether minor version upgrades are applied automatically to the DB instance during the maintenance window. An outage occurs when all the following conditions are met:</p> <ul> <li> <p>The automatic upgrade is enabled for the maintenance window.</p> </li> <li> <p>A newer minor version is available.</p> </li> <li> <p>RDS has enabled automatic patching for the engine version.</p> </li> </ul> <p>If any of the preceding conditions isn't met, Amazon RDS applies the change as soon as possible and doesn't cause an outage.</p> <p>For an RDS Custom DB instance, don't enable this setting. Otherwise, the operation returns an error.</p>",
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
              "<p>The license model for the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p>RDS for MariaDB - <code>general-public-license</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>license-included</code> </p> </li> <li> <p>RDS for MySQL - <code>general-public-license</code> </p> </li> <li> <p>RDS for Oracle - <code>bring-your-own-license | license-included</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql-license</code> </p> </li> </ul>",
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
              "<p>The new Provisioned IOPS (I/O operations per second) value for the RDS instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request. If you are migrating from Provisioned IOPS to standard storage, set this value to 0. The DB instance will require a reboot for the change in storage type to take effect.</p> <p>If you choose to migrate your DB instance from using standard storage to using Provisioned IOPS, or from using Provisioned IOPS to using standard storage, the process can take time. The duration of the migration depends on several factors such as database load, storage size, storage type (standard or Provisioned IOPS), amount of IOPS provisioned (if any), and the number of prior scale storage operations. Typical migration times are under 24 hours, but the process can take up to several days in some cases. During the migration, the DB instance is available for use, but might experience performance degradation. While the migration takes place, nightly backups for the instance are suspended. No other Amazon RDS operations can take place for the instance, including modifying the instance, rebooting the instance, deleting the instance, creating a read replica for the instance, and creating a DB snapshot of the instance.</p> <p>Constraints:</p> <ul> <li> <p>For RDS for MariaDB, RDS for MySQL, RDS for Oracle, and RDS for PostgreSQL - The value supplied must be at least 10% greater than the current value. Values that are not at least 10% greater than the existing value are rounded up so that they are 10% greater than the current value.</p> </li> </ul> <p>Default: Uses existing setting</p>",
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The option group to associate the DB instance with.</p> <p>Changing this parameter doesn't result in an outage, with one exception. If the parameter change results in an option group that enables OEM, it can cause a brief period, lasting less than a second, during which new connections are rejected but existing connections aren't interrupted.</p> <p>The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              "<p>The new identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot occurs immediately if you enable <code>ApplyImmediately</code>, or will occur during the next maintenance window if you disable <code>ApplyImmediately</code>. This value is stored as a lowercase string.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The storage type to associate with the DB instance.</p> <p>If you specify Provisioned IOPS (<code>io1</code>), you must also include a value for the <code>Iops</code> parameter.</p> <p>If you choose to migrate your DB instance from using standard storage to using Provisioned IOPS, or from using Provisioned IOPS to using standard storage, the process can take time. The duration of the migration depends on several factors such as database load, storage size, storage type (standard or Provisioned IOPS), amount of IOPS provisioned (if any), and the number of prior scale storage operations. Typical migration times are under 24 hours, but the process can take up to several days in some cases. During the migration, the DB instance is available for use, but might experience performance degradation. While the migration takes place, nightly backups for the instance are suspended. No other Amazon RDS operations can take place for the instance, including modifying the instance, rebooting the instance, deleting the instance, creating a read replica for the instance, and creating a DB snapshot of the instance.</p> <p>Valid Values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>Default: <code>io1</code>, if the <code>Iops</code> parameter is specified. Otherwise, <code>gp2</code>.</p>',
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
              "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    CACertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The CA certificate identifier to use for the DB instance\'s server certificate.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Active Directory directory ID to move the DB instance to. Specify <code>none</code> to remove the instance from its current domain. You must create the domain before this operation. Currently, you can create only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          }),
      )
      .exactOptional(),
    DomainFqdn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainOu: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainAuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          }),
      )
      .exactOptional(),
    DomainDnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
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
              "<p>Specifies whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags aren't copied.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting. For more information, see <code>ModifyDBCluster</code>.</p>",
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
              "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collection of Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>",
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
              "<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>If you change the <code>DBPortNumber</code> value, your database restarts regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>Amazon Aurora - <code>3306</code> </p> </li> <li> <p>RDS for MariaDB - <code>3306</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>1433</code> </p> </li> <li> <p>RDS for MySQL - <code>3306</code> </p> </li> <li> <p>RDS for Oracle - <code>1521</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>5432</code> </p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>For RDS for Microsoft SQL Server, the value can't be <code>1234</code>, <code>1434</code>, <code>3260</code>, <code>3343</code>, <code>3389</code>, <code>47001</code>, or <code>49152-49156</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p> <code>PubliclyAccessible</code> only applies to DB instances in a VPC. The DB instance must be part of a public subnet and <code>PubliclyAccessible</code> must be enabled for it to be publicly accessible.</p> <p>Changes to the <code>PubliclyAccessible</code> parameter are applied immediately regardless of the value of the <code>ApplyImmediately</code> parameter.</p>",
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
              '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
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
              "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    DisableDomain: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to remove the DB instance from the Active Directory domain.',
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
              '<p>The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>Default: <code>1</code> </p> <p>Valid Values: <code>0 - 15</code> </p>',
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
              "<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn't enabled.</p> <p>This setting doesn't apply to Amazon Aurora. Mapping Amazon Web Services IAM accounts to database accounts is managed by the DB cluster.</p> <p>For more information about IAM database authentication, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html\"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              '<p>Specifies whether to enable Performance Insights for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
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
              "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS returns an error.</p>",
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
              "<p>The log types to be enabled for export to CloudWatch Logs for a specific DB instance.</p> <p>A change to the <code>CloudwatchLogsExportConfiguration</code> parameter is always applied to the DB instance immediately. Therefore, the <code>ApplyImmediately</code> parameter has no effect.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    UseDefaultProcessorFeatures: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              'Specifies whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          }),
      )
      .exactOptional(),
    CertificateRotationRestart: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the DB instance is restarted when you rotate your SSL/TLS certificate.</p> <p>By default, the DB instance is restarted when you rotate your SSL/TLS certificate. The certificate is not updated until the DB instance is restarted.</p> <important> <p>Set this parameter only if you are <i>not</i> using SSL/TLS to connect to the DB instance.</p> </important> <p>If you are using SSL/TLS to connect to the DB instance, follow the appropriate instructions for your DB engine to rotate your SSL/TLS certificate:</p> <ul> <li> <p>For more information about rotating your SSL/TLS certificate for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate.</a> in the <i>Amazon RDS User Guide.</i> </p> </li> <li> <p>For more information about rotating your SSL/TLS certificate for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          }),
      )
      .exactOptional(),
    ReplicaMode: z
      .intersection(
        ReplicaModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that sets the open mode of a replica database to either mounted or read-only.</p> <note> <p>Currently, this parameter is only supported for Oracle DB instances.</p> </note> <p>Mounted DB replicas are included in Oracle Enterprise Edition. The main use case for mounted replicas is cross-Region disaster recovery. The primary database doesn't use Active Data Guard to transmit information to the mounted replica. Because it doesn't accept user connections, a mounted replica can't serve a read-only workload. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html\">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    EnableCustomerOwnedIp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AwsBackupRecoveryPointArn: z
      .intersection(
        AwsBackupRecoveryPointArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the recovery point in Amazon Web Services Backup.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    AutomationMode: z
      .intersection(
        AutomationModeSchema,
        z
          .any()
          .meta({
            description:
              'The automation mode of the RDS Custom DB instance. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all paused</code>, the instance pauses automation for the duration set by <code>ResumeFullAutomationModeMinutes</code>.',
          }),
      )
      .exactOptional(),
    ResumeFullAutomationModeMinutes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation.</p> <p>Default: <code>60</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be at least 60.</p> </li> <li> <p>Must be no more than 1,440.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The storage throughput value for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>If the DB instance doesn't manage the master user password with Amazon Web Services Secrets Manager, you can turn on this management. In this case, you can't specify <code>MasterUserPassword</code>.</p> <p>If the DB instance already manages the master user password with Amazon Web Services Secrets Manager, and you specify that the master user password is not managed with Amazon Web Services Secrets Manager, then you must specify <code>MasterUserPassword</code>. In this case, Amazon RDS deletes the secret and uses the new password for the master user specified by <code>MasterUserPassword</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html\">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can't manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    RotateMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster. The secret value contains the updated password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>You must apply the change immediately when rotating the master user password.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if both of the following conditions are met:</p> <ul> <li> <p>The DB instance doesn't manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If the DB instance already manages the master user password in Amazon Web Services Secrets Manager, you can't change the KMS key used to encrypt the secret.</p> </li> <li> <p>You are turning on <code>ManageMasterUserPassword</code> to manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If you are turning on <code>ManageMasterUserPassword</code> and don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> </li> </ul> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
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
              "<p>The target Oracle DB engine when you convert a non-CDB to a CDB. This intermediate step is necessary to upgrade an Oracle Database 19c non-CDB to an Oracle Database 21c CDB.</p> <p>Note the following requirements:</p> <ul> <li> <p>Make sure that you specify <code>oracle-ee-cdb</code> or <code>oracle-se2-cdb</code>.</p> </li> <li> <p>Make sure that your DB engine runs Oracle Database 19c with an April 2021 or later RU.</p> </li> </ul> <p>Note the following limitations:</p> <ul> <li> <p>You can't convert a CDB to a non-CDB.</p> </li> <li> <p>You can't convert a replica database.</p> </li> <li> <p>You can't convert a non-CDB to a CDB and upgrade the engine version in the same command.</p> </li> <li> <p>You can't convert the existing custom parameter or option group when it has options or parameters that are permanent or persistent. In this situation, the DB instance reverts to the default option and parameter group. To avoid reverting to the default, specify a new parameter group with <code>--db-parameter-group-name</code> and a new option group with <code>--option-group-name</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBInstanceMessage' })

export type ModifyDBInstanceMessage = z.infer<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBParameterGroupMessageSchema = z
  .object({
    DBParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing <code>DBParameterGroup</code>.</p> </li> </ul>',
        }),
    ),
    Parameters: z.intersection(
      ParametersListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of parameter names, values, and the application methods for the parameter update. At least one parameter name, value, and application method must be supplied; later arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <p>You can use the <code>immediate</code> value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters.</p> <p>When the application method is <code>immediate</code>, changes to dynamic parameters are applied immediately to the DB instances associated with the parameter group.</p> <p>When the application method is <code>pending-reboot</code>, changes to dynamic and static parameters are applied after a reboot without failover to the DB instances associated with the parameter group.</p> <note> <p>You can\'t use <code>pending-reboot</code> with dynamic parameters on RDS for SQL Server DB instances. Use <code>immediate</code>.</p> </note> <p>For more information on modifying DB parameters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithParamGroups.html">Working with DB parameter groups</a> in the <i>Amazon RDS User Guide</i>.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBParameterGroupMessage' })

export type ModifyDBParameterGroupMessage = z.infer<typeof ModifyDBParameterGroupMessageSchema>

export const ModifyDBProxyEndpointRequestSchema = z
  .object({
    DBProxyEndpointName: z.intersection(
      DBProxyEndpointNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the DB proxy sociated with the DB proxy endpoint that you want to modify.',
        }),
    ),
    NewDBProxyEndpointName: z
      .intersection(
        DBProxyEndpointNameSchema,
        z
          .any()
          .meta({
            description:
              "The new identifier for the <code>DBProxyEndpoint</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The VPC security group IDs for the DB proxy endpoint. When the DB proxy endpoint uses a different VPC than the original proxy, you also specify a different set of security group IDs than for the original proxy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyEndpointRequest' })

export type ModifyDBProxyEndpointRequest = z.infer<typeof ModifyDBProxyEndpointRequestSchema>

export const ModifyDBProxyRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the <code>DBProxy</code> to modify.' }),
    ),
    NewDBProxyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The new identifier for the <code>DBProxy</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    Auth: z
      .intersection(
        UserAuthConfigListSchema,
        z
          .any()
          .meta({ description: 'The new authentication settings for the <code>DBProxy</code>.' }),
      )
      .exactOptional(),
    RequireTLS: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "Whether Transport Layer Security (TLS) encryption is required for connections to the proxy. By enabling this setting, you can enforce encrypted TLS connections to the proxy, even if the associated database doesn't use TLS.",
          }),
      )
      .exactOptional(),
    IdleClientTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it. You can set this value higher or lower than the connection timeout limit for the associated database.',
          }),
      )
      .exactOptional(),
    DebugLogging: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in Amazon Web Services Secrets Manager.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: 'The new list of security groups for the <code>DBProxy</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyRequest' })

export type ModifyDBProxyRequest = z.infer<typeof ModifyDBProxyRequestSchema>

export const ModifyDBProxyTargetGroupRequestSchema = z
  .object({
    TargetGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the target group to modify.' }),
    ),
    DBProxyName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the proxy.' }),
    ),
    ConnectionPoolConfig: z
      .intersection(
        ConnectionPoolConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The settings that determine the size and behavior of the connection pool for the target group.',
          }),
      )
      .exactOptional(),
    NewName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The new name for the modified <code>DBProxyTarget</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBProxyTargetGroupRequest' })

export type ModifyDBProxyTargetGroupRequest = z.infer<typeof ModifyDBProxyTargetGroupRequestSchema>

export const ModifyDBSnapshotAttributeMessageSchema = z
  .object({
    DBSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier for the DB snapshot to modify the attributes for.' }),
    ),
    AttributeName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual DB snapshot, set this value to <code>restore</code>.</p> <note> <p>To view the list of attributes available to modify, use the <a>DescribeDBSnapshotAttributes</a> API operation.</p> </note>',
        }),
    ),
    ValuesToAdd: z
      .intersection(
        AttributeValueListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of DB snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual snapshot, set this list to include one or more Amazon Web Services account IDs, or <code>all</code> to make the manual DB snapshot restorable by any Amazon Web Services account. Do not add the <code>all</code> value for any manual DB snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p>",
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
              '<p>A list of DB snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual snapshot, set this list to include one or more Amazon Web Services account identifiers, or <code>all</code> to remove authorization for any Amazon Web Services account to copy or restore the DB snapshot. If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore the manual DB snapshot.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBSnapshotAttributeMessage' })

export type ModifyDBSnapshotAttributeMessage = z.infer<
  typeof ModifyDBSnapshotAttributeMessageSchema
>

export const ModifyDBSnapshotMessageSchema = z
  .object({
    DBSnapshotIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the DB snapshot to modify.' }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine version to upgrade the DB snapshot to.</p> <p>The following are the database engines and engine versions that are available when you upgrade a DB snapshot.</p> <p> <b>MySQL</b> </p> <ul> <li> <p> <code>5.5.46</code> (supported for 5.1 DB snapshots)</p> </li> </ul> <p> <b>Oracle</b> </p> <ul> <li> <p> <code>19.0.0.0.ru-2022-01.rur-2022-01.r1</code> (supported for 12.2.0.1 DB snapshots)</p> </li> <li> <p> <code>19.0.0.0.ru-2022-07.rur-2022-07.r1</code> (supported for 12.1.0.2 DB snapshots)</p> </li> <li> <p> <code>12.1.0.2.v8</code> (supported for 12.1.0.1 DB snapshots)</p> </li> <li> <p> <code>11.2.0.4.v12</code> (supported for 11.2.0.2 DB snapshots)</p> </li> <li> <p> <code>11.2.0.4.v11</code> (supported for 11.2.0.3 DB snapshots)</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>For the list of engine versions that are available for upgrading a DB snapshot, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html#USER_UpgradeDBInstance.PostgreSQL.MajorVersion"> Upgrading the PostgreSQL DB Engine for Amazon RDS</a>.</p>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The option group to identify with the upgraded DB snapshot.</p> <p>You can specify this parameter when you upgrade an Oracle DB snapshot. The same option group considerations apply when upgrading a DB snapshot as when upgrading a DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Oracle.html#USER_UpgradeDBInstance.Oracle.OGPG.OG">Option group considerations</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyDBSnapshotMessage' })

export type ModifyDBSnapshotMessage = z.infer<typeof ModifyDBSnapshotMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = z
  .object({
    DBSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mydbsubnetgroup</code> </p>",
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
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyDBSubnetGroupMessage' })

export type ModifyDBSubnetGroupMessage = z.infer<typeof ModifyDBSubnetGroupMessageSchema>

export const ModifyEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the RDS event notification subscription.' }),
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
              "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. For RDS Proxy events, specify <code>db-proxy</code>. If this value isn't specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>",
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
              'A list of event categories for a source type (<code>SourceType</code>) that you want to subscribe to. You can see a list of the categories for a given source type in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'A value that indicates whether to activate the subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyEventSubscriptionMessage' })

export type ModifyEventSubscriptionMessage = z.infer<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The cluster identifier for the global cluster to modify. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global database cluster.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    NewGlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The new cluster identifier for the global database cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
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
              "Specifies whether to enable deletion protection for the global database cluster. The global database cluster can't be deleted when deletion protection is enabled.",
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
              "<p>The version number of the database engine to which you want to upgrade. </p> <p>To list all of the available engine versions for <code>aurora-mysql</code> (for MySQL-based Aurora global databases), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query '*[]|[?SupportsGlobalDatabases == `true`].[EngineVersion]'</code> </p> <p>To list all of the available engine versions for <code>aurora-postgresql</code> (for PostgreSQL-based Aurora global databases), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query '*[]|[?SupportsGlobalDatabases == `true`].[EngineVersion]'</code> </p>",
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
              "<p>Specifies whether to allow major version upgrades.</p> <p>Constraints: Must be enabled if you specify a value for the <code>EngineVersion</code> parameter that's a different major version than the global cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version. Apply any custom parameter groups after completing the upgrade.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyGlobalClusterMessage' })

export type ModifyGlobalClusterMessage = z.infer<typeof ModifyGlobalClusterMessageSchema>

export const OptionConfigurationListSchema = z
  .array(z.intersection(OptionConfigurationSchema, z.any()))
  .meta({ ref: 'OptionConfigurationList' })

export type OptionConfigurationList = z.infer<typeof OptionConfigurationListSchema>

export const OptionNamesListSchema = z.array(StringSchema).meta({ ref: 'OptionNamesList' })

export type OptionNamesList = z.infer<typeof OptionNamesListSchema>

export const ModifyOptionGroupMessageSchema = z
  .object({
    OptionGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the option group to be modified.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance once it is associated with a DB instance</p>",
        }),
    ),
    OptionsToInclude: z
      .intersection(
        OptionConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Options in this list are added to the option group or, if already present, the specified configuration is used to update the existing configuration.',
          }),
      )
      .exactOptional(),
    OptionsToRemove: z
      .intersection(
        OptionNamesListSchema,
        z.any().meta({ description: 'Options in this list are removed from the option group.' }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to apply the change immediately or during the next maintenance window for each instance associated with the option group.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ModifyOptionGroupMessage' })

export type ModifyOptionGroupMessage = z.infer<typeof ModifyOptionGroupMessageSchema>

export const PromoteReadReplicaDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier of the DB cluster read replica to promote. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster read replica.</p> </li> </ul> <p>Example: <code>my-cluster-replica1</code> </p>",
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'PromoteReadReplicaDBClusterMessage' })

export type PromoteReadReplicaDBClusterMessage = z.infer<
  typeof PromoteReadReplicaDBClusterMessageSchema
>

export const PromoteReadReplicaMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing read replica DB instance.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        }),
    ),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. Setting this parameter to 0 disables automated backups.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> </ul>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'PromoteReadReplicaMessage' })

export type PromoteReadReplicaMessage = z.infer<typeof PromoteReadReplicaMessageSchema>

export const PurchaseReservedDBInstancesOfferingMessageSchema = z
  .object({
    ReservedDBInstancesOfferingId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Reserved DB instance offering to purchase.</p> <p>Example: 438012d3-4052-4cc7-b2e3-8d3372e0e706</p>',
        }),
    ),
    ReservedDBInstanceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Customer-specified identifier to track this reservation.</p> <p>Example: myreservationID</p>',
          }),
      )
      .exactOptional(),
    DBInstanceCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of instances to reserve.</p> <p>Default: <code>1</code> </p>',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'PurchaseReservedDBInstancesOfferingMessage' })

export type PurchaseReservedDBInstancesOfferingMessage = z.infer<
  typeof PurchaseReservedDBInstancesOfferingMessageSchema
>

export const RebootDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'RebootDBClusterMessage' })

export type RebootDBClusterMessage = z.infer<typeof RebootDBClusterMessageSchema>

export const RebootDBInstanceMessageSchema = z
  .object({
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
              "<p>A value that indicates whether the reboot is conducted through a Multi-AZ failover.</p> <p>Constraint: You can't enable force failover if the instance isn't configured for Multi-AZ.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RebootDBInstanceMessage' })

export type RebootDBInstanceMessage = z.infer<typeof RebootDBInstanceMessageSchema>

export const RegisterDBProxyTargetsRequestSchema = z
  .object({
    DBProxyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the <code>DBProxy</code> that is associated with the <code>DBProxyTargetGroup</code>.',
        }),
    ),
    TargetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the <code>DBProxyTargetGroup</code>.' }),
      )
      .exactOptional(),
    DBInstanceIdentifiers: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'One or more DB instance identifiers.' }),
      )
      .exactOptional(),
    DBClusterIdentifiers: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'One or more DB cluster identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RegisterDBProxyTargetsRequest' })

export type RegisterDBProxyTargetsRequest = z.infer<typeof RegisterDBProxyTargetsRequestSchema>

export const RemoveFromGlobalClusterMessageSchema = z
  .object({
    GlobalClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster identifier to detach from the Aurora global database cluster.',
          }),
      )
      .exactOptional(),
    DbClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Aurora global database cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveFromGlobalClusterMessage' })

export type RemoveFromGlobalClusterMessage = z.infer<typeof RemoveFromGlobalClusterMessageSchema>

export const RemoveRoleFromDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the DB cluster to disassociate the IAM role from.' }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to disassociate from the Aurora DB cluster, for example <code>arn:aws:iam::123456789012:role/AuroraAccessRole</code>.',
        }),
    ),
    FeatureName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For information about supported feature names, see <a>DBEngineVersion</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveRoleFromDBClusterMessage' })

export type RemoveRoleFromDBClusterMessage = z.infer<typeof RemoveRoleFromDBClusterMessageSchema>

export const RemoveRoleFromDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the DB instance to disassociate the IAM role from.' }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB instance, for example, <code>arn:aws:iam::123456789012:role/AccessRole</code>.',
        }),
    ),
    FeatureName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the feature for the DB instance that the IAM role is to be disassociated from. For information about supported feature names, see <code>DBEngineVersion</code>.',
        }),
    ),
  })
  .meta({ ref: 'RemoveRoleFromDBInstanceMessage' })

export type RemoveRoleFromDBInstanceMessage = z.infer<typeof RemoveRoleFromDBInstanceMessageSchema>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the RDS event notification subscription you want to remove a source identifier from.',
        }),
    ),
    SourceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
        }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RemoveSourceIdentifierFromSubscriptionMessage' })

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
            'The Amazon RDS resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide.</i> ',
        }),
    ),
    TagKeys: z.intersection(
      KeyListSchema,
      z.any().meta({ description: 'The tag key (name) of the tag to be removed.' }),
    ),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RemoveTagsFromResourceMessage' })

export type RemoveTagsFromResourceMessage = z.infer<typeof RemoveTagsFromResourceMessageSchema>

export const ResetDBClusterParameterGroupMessageSchema = z
  .object({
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
              "A value that indicates whether to reset all parameters in the DB cluster parameter group to their default values. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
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
              "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is enabled.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ResetDBClusterParameterGroupMessage' })

export type ResetDBClusterParameterGroupMessage = z.infer<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const ResetDBParameterGroupMessageSchema = z
  .object({
    DBParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing <code>DBParameterGroup</code>.</p> </li> </ul>',
        }),
    ),
    ResetAllParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether to reset all parameters in the DB parameter group to default values. By default, all parameters in the DB parameter group are reset to default values.',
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
              '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p> <b>MySQL</b> </p> <p>Valid Values (for Apply method): <code>immediate</code> | <code>pending-reboot</code> </p> <p>You can use the immediate value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters, and changes are applied when DB instance reboots.</p> <p> <b>MariaDB</b> </p> <p>Valid Values (for Apply method): <code>immediate</code> | <code>pending-reboot</code> </p> <p>You can use the immediate value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters, and changes are applied when DB instance reboots.</p> <p> <b>Oracle</b> </p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'ResetDBParameterGroupMessage' })

export type ResetDBParameterGroupMessage = z.infer<typeof ResetDBParameterGroupMessageSchema>

export const RestoreDBClusterFromS3MessageSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'A list of Availability Zones (AZs) where instances in the restored DB cluster can be created.',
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
              '<p>The number of days for which automated backups of the restored DB cluster are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CharacterSetName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates that the restored DB cluster should be associated with the specified CharacterSet.',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The database name for the restored DB cluster.' }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB cluster to create from the source data in the Amazon S3 bucket. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        }),
    ),
    DBClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the DB cluster parameter group to associate with the restored DB cluster. If this argument is omitted, the default parameter group for the engine version is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
              'A list of EC2 VPC security groups to associate with the restored DB cluster.',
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
              '<p>A DB subnet group to associate with the restored DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
          }),
      )
      .exactOptional(),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>aurora-mysql</code> (for Aurora MySQL)</p>',
        }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version number of the database engine to use.</p> <p>To list all of the available engine versions for <code>aurora-mysql</code> (Aurora MySQL), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p> <b>Aurora MySQL</b> </p> <p>Examples: <code>5.7.mysql_aurora.2.07.1</code>, <code>8.0.mysql_aurora.3.02.0</code> </p>',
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
              '<p>The port number on which the instances in the restored DB cluster accept connections.</p> <p>Default: <code>3306</code> </p>',
          }),
      )
      .exactOptional(),
    MasterUsername: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the master user for the restored DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
        }),
    ),
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The password for the master database user. This password can contain any printable ASCII character except "/", """, or "@".</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates that the restored DB cluster should be associated with the specified option group.</p> <p>Permanent options can't be removed from an option group. An option group can't be removed from a DB cluster once it is associated with a DB cluster.</p>",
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
              '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether the restored DB cluster is encrypted.',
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
              '<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If the StorageEncrypted parameter is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS will use your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SourceEngine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the database engine that was backed up to create the files stored in the Amazon S3 bucket.</p> <p>Valid values: <code>mysql</code> </p>',
        }),
    ),
    SourceEngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version of the database that the backup files were created from.</p> <p>MySQL versions 5.5, 5.6, and 5.7 are supported.</p> <p>Example: <code>5.6.40</code>, <code>5.7.28</code> </p>',
        }),
    ),
    S3BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket that contains the data used to create the Amazon Aurora DB cluster.',
        }),
    ),
    S3Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The prefix for all of the file names that contain the data used to create the Amazon Aurora DB cluster. If you do not specify a <b>SourceS3Prefix</b> value, then the Amazon Aurora DB cluster is created by using all of the files in the Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    S3IngestionRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services Identity and Access Management (IAM) role that authorizes Amazon RDS to access the Amazon S3 bucket on your behalf.',
        }),
    ),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <note> <p>Currently, Backtrack is only supported for Aurora MySQL DB clusters.</p> </note> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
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
              '<p>The list of logs that the restored DB cluster is to export to CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
              "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.",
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
              'A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos Authentication to authenticate users that connect to the DB cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> </p> <p>Default: <code>aurora</code> </p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RestoreDBClusterFromS3Message' })

export type RestoreDBClusterFromS3Message = z.infer<typeof RestoreDBClusterFromS3MessageSchema>

export const RestoreDBClusterFromSnapshotMessageSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Provides the list of Availability Zones (AZs) where instances in the restored DB cluster can be created.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
        }),
    ),
    SnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
        }),
    ),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
        }),
    ),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the database engine to use for the new DB cluster. If you don\'t specify an engine version, the default version for the database engine in the Amazon Web Services Region is used.</p> <p>To list all of the available engine versions for Aurora MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p> <b>Aurora MySQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.html">Database engine updates for Amazon Aurora MySQL</a> in the <i>Amazon Aurora User Guide</i>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Updates.20180305.html">Amazon Aurora PostgreSQL releases and engine versions</a> in the <i>Amazon Aurora User Guide</i>.</p> <p> <b>MySQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">Amazon RDS for MySQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p> <b>PostgreSQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL versions and extensions</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: This value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DB subnet group.</p> <p>Example: <code>mydbsubnetgroup</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The database name for the restored DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the option group to use for the restored DB cluster.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
              '<p>A list of VPC security groups that the new DB cluster will belong to.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The tags to be assigned to the restored DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              "<p>The Amazon Web Services KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>When you don't specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> isn't encrypted, then the restored DB cluster isn't encrypted.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <note> <p>Currently, Backtrack is only supported for Aurora MySQL DB clusters.</p> </note> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul> <p>Valid for: Aurora DB clusters only</p>',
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
              '<p>The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>RDS for MySQL</b> </p> <p>Possible values are <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>RDS for PostgreSQL</b> </p> <p>Possible values are <code>postgresql</code> and <code>upgrade</code>.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>Possible value is <code>postgresql</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    ScalingConfiguration: z
      .intersection(
        ScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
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
              "<p>The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default DB cluster parameter group for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing default DB cluster parameter group.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              "<p>A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation. Currently, only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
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
              '<p>Specify the name of the IAM role to be used when making API calls to the Directory Service.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    DBClusterInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the each DB instance in the Multi-AZ DB cluster, for example db.m6gd.xlarge. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Multi-AZ DB clusters only</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Default: <code>aurora</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints: Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RestoreDBClusterFromSnapshotMessage' })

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
            "<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
        }),
    ),
    RestoreType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          }),
      )
      .exactOptional(),
    SourceDBClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    RestoreToTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter isn't provided</p> </li> <li> <p>Can't be specified if the <code>UseLatestRestorableTime</code> parameter is enabled</p> </li> <li> <p>Can't be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              "<p>A value that indicates whether to restore the DB cluster to the latest restorable backup time. By default, the DB cluster isn't restored to the latest restorable backup time.</p> <p>Constraints: Can't be specified if <code>RestoreToTime</code> parameter is provided.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: A value from <code>1150-65535</code>.</p> <p>Default: The default port for the engine.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the option group for the new DB cluster.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
              '<p>A list of VPC security groups that the new DB cluster belongs to.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different from the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster isn't encrypted, then the restored DB cluster isn't encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that isn't encrypted, then the restore request is rejected.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    BacktrackWindow: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul> <p>Valid for: Aurora MySQL DB clusters only</p>',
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
              '<p>The list of logs that the restored DB cluster is to export to CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>RDS for MySQL</b> </p> <p>Possible values are <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>RDS for PostgreSQL</b> </p> <p>Possible values are <code>postgresql</code> and <code>upgrade</code>.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>Possible value is <code>postgresql</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
              "<p>The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default DB cluster parameter group for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DB cluster parameter group.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              "<p>A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
              '<p>A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos Authentication to authenticate users that connect to the DB cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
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
              '<p>Specify the name of the IAM role to be used when making API calls to the Directory Service.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    ScalingConfiguration: z
      .intersection(
        ScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    EngineMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine mode of the new cluster. Specify <code>provisioned</code> or <code>serverless</code>, depending on the type of the cluster you are creating. You can create an Aurora Serverless v1 clone from a provisioned cluster, or a provisioned clone from an Aurora Serverless v1 cluster. To create a clone that is an Aurora Serverless v1 cluster, the original cluster must be an Aurora Serverless v1 cluster or an encrypted provisioned cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    DBClusterInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the each DB instance in the Multi-AZ DB cluster, for example db.m6gd.xlarge. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Multi-AZ DB clusters only</p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Default: <code>aurora</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>Valid for: Multi-AZ DB clusters only</p>",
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
              '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints: Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> <p>Valid for: Multi-AZ DB clusters only</p>',
          }),
      )
      .exactOptional(),
    ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationSchema.exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for: Aurora DB clusters only</p>',
          }),
      )
      .exactOptional(),
    SourceDbClusterResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The resource ID of the source DB cluster from which to restore.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RestoreDBClusterToPointInTimeMessage' })

export type RestoreDBClusterToPointInTimeMessage = z.infer<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const RestoreDBInstanceFromDBSnapshotMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Name of the DB instance to create from the DB snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 numbers, letters, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        }),
    ),
    DBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier for the DB snapshot to restore from.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBSnapshot.</p> </li> <li> <p>Can't be specified when <code>DBClusterSnapshotIdentifier</code> is specified.</p> </li> <li> <p>Must be specified when <code>DBClusterSnapshotIdentifier</code> isn't specified.</p> </li> <li> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> </li> </ul>",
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
              '<p>The compute and memory capacity of the Amazon RDS DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: The same DBInstanceClass as the original DB instance.</p>',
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
              '<p>The port number on which the database accepts connections.</p> <p>Default: The same port as the original DB instance</p> <p>Constraints: Value must be <code>1150-65535</code> </p>',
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
              "<p>The Availability Zone (AZ) where the DB instance will be created.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>Example: <code>us-east-1a</code> </p>",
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
              '<p>The DB subnet group name to use for the new instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
              "<p>A value that indicates whether the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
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
              '<p>A value that indicates whether minor version upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>If you restore an RDS Custom DB instance, you must disable this parameter.</p>',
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
              "<p>License model information for the restored DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Same as source.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>",
          }),
      )
      .exactOptional(),
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The database name for the restored DB instance.</p> <p>This parameter doesn't apply to the MySQL, PostgreSQL, or MariaDB engines. It also doesn't apply to RDS Custom DB instances.</p>",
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
              "<p>The database engine to use for the new instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source. For example, you can restore a MariaDB 10.1 DB instance from a MySQL 5.6 snapshot.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>",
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
              '<p>Specifies the amount of provisioned IOPS for the DB instance, expressed in I/O operations per second. If this parameter isn\'t specified, the IOPS value is taken from the backup. If this parameter is set to 0, the new instance is converted to a non-PIOPS instance. The conversion takes additional time, though your DB instance is available for connections before the conversion starts.</p> <p>The provisioned IOPS value must follow the requirements for your database engine. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints: Must be an integer greater than 1000.</p>',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the option group to be used for the restored DB instance.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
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
              "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the Active Directory directory ID to restore the DB instance in. The domain/ must be created prior to this operation. Currently, you can create only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    DomainFqdn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainOu: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainAuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Constraints:</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          }),
      )
      .exactOptional(),
    DomainDnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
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
              '<p>A value that indicates whether to copy all tags from the restored DB instance to snapshots of the DB instance.</p> <p>In most cases, tags aren\'t copied by default. However, when you restore a DB instance from a DB snapshot, RDS checks whether you specify new tags. If yes, the new tags are added to the restored DB instance. If there are no new tags, RDS looks for the tags from the source DB instance for the DB snapshot, and then adds those tags to the restored DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html#USER_Tagging.CopyTags"> Copying tags to DB instance snapshots</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
              "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping is disabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
              '<p>The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    UseDefaultProcessorFeatures: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you don't specify a value for <code>DBParameterGroupName</code>, then RDS uses the default <code>DBParameterGroup</code> for the specified DB engine.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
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
              'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    EnableCustomerOwnedIp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomIamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    BackupTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies where automated backups and manual snapshots are stored for the restored DB instance.</p> <p>Possible values are <code>outposts</code> (Amazon Web Services Outposts) and <code>region</code> (Amazon Web Services Region). The default is <code>region</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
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
              "<p>The identifier for the RDS for MySQL Multi-AZ DB cluster snapshot to restore from.</p> <p>For more information on Multi-AZ DB clusters, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html\"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Multi-AZ DB cluster snapshot.</p> </li> <li> <p>Can't be specified when <code>DBSnapshotIdentifier</code> is specified.</p> </li> <li> <p>Must be specified when <code>DBSnapshotIdentifier</code> isn't specified.</p> </li> <li> <p>If you are restoring from a shared manual Multi-AZ DB cluster snapshot, the <code>DBClusterSnapshotIdentifier</code> must be the ARN of the shared snapshot.</p> </li> <li> <p>Can't be the identifier of an Aurora DB cluster snapshot.</p> </li> <li> <p>Can't be the identifier of an RDS for PostgreSQL Multi-AZ DB cluster snapshot.</p> </li> </ul>",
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
              '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in CreateDBInstance.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RestoreDBInstanceFromDBSnapshotMessage' })

export type RestoreDBInstanceFromDBSnapshotMessage = z.infer<
  typeof RestoreDBInstanceFromDBSnapshotMessageSchema
>

export const RestoreDBInstanceFromS3MessageSchema = z
  .object({
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the database to create when the DB instance is created. Follow the naming rules specified in <code>CreateDBInstance</code>.',
          }),
      )
      .exactOptional(),
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
        }),
    ),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          }),
      )
      .exactOptional(),
    DBInstanceClass: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The compute and memory capacity of the DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Importing from Amazon S3 isn\'t supported on the db.t2.micro DB instance class.</p>',
        }),
    ),
    Engine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>mysql</code> </p>',
        }),
    ),
    MasterUsername: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name for the master user.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
              '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>Constraints: Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> <p> <b>MariaDB</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>Microsoft SQL Server</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>Oracle</b> </p> <p>Constraints: Must contain from 8 to 30 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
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
            description: 'A list of VPC security groups to associate with this DB instance.',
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
              '<p>The Availability Zone that the DB instance is created in. For information about Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: A random, system-chosen Availability Zone in the endpoint\'s Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p> <p>Constraint: The <code>AvailabilityZone</code> parameter can\'t be specified if the DB instance is a Multi-AZ deployment. The specified Availability Zone must be in the same Amazon Web Services Region as the current endpoint.</p>',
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
              '<p>A DB subnet group to associate with this DB instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
              '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC). For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then the default <code>DBParameterGroup</code> for the specified DB engine is used.</p>',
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
              'The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. For more information, see <code>CreateDBInstance</code>.',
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
              '<p>The time range each day during which automated backups are created if automated backups are enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
              '<p>The port number on which the database accepts connections.</p> <p>Type: Integer</p> <p>Valid Values: <code>1150</code>-<code>65535</code> </p> <p>Default: <code>3306</code> </p>',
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
              "A value that indicates whether the DB instance is a Multi-AZ deployment. If the DB instance is a Multi-AZ deployment, you can't set the <code>AvailabilityZone</code> parameter.",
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
              'The version number of the database engine to use. Choose the latest minor version of your database engine. For information about engine versions, see <code>CreateDBInstance</code>, or call <code>DescribeDBEngineVersions</code>.',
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
              'A value that indicates whether minor engine upgrades are applied automatically to the DB instance during the maintenance window. By default, minor engine upgrades are not applied automatically.',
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
              'The license model for this DB instance. Use <code>general-public-license</code>.',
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
              'The amount of Provisioned IOPS (input/output operations per second) to allocate initially for the DB instance. For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the option group to associate with this DB instance. If this argument is omitted, the default option group for the specified engine is used.',
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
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
              'A list of tags to associate with this DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified; otherwise <code>gp2</code> </p>',
          }),
      )
      .exactOptional(),
    StorageEncrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether the new DB instance is encrypted or not.',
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
              '<p>The Amazon Web Services KMS key identifier for an encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If the <code>StorageEncrypted</code> parameter is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS will use your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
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
    MonitoringInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: 0, 1, 5, 10, 15, 30, 60</p> <p>Default: <code>0</code> </p>',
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
              '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting Up and Enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    SourceEngine: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the engine of your source database.</p> <p>Valid Values: <code>mysql</code> </p>',
        }),
    ),
    SourceEngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The version of the database that the backup files were created from.</p> <p>MySQL versions 5.6 and 5.7 are supported.</p> <p>Example: <code>5.6.40</code> </p>',
        }),
    ),
    S3BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of your Amazon S3 bucket that contains your database backup file.',
        }),
    ),
    S3Prefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The prefix of your Amazon S3 bucket.' }),
      )
      .exactOptional(),
    S3IngestionRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Web Services Identity and Access Management (IAM) role to allow Amazon RDS to access your Amazon S3 bucket.',
        }),
    ),
    EnablePerformanceInsights: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to enable Performance Insights for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
              '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
          }),
      )
      .exactOptional(),
    PerformanceInsightsRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days to retain Performance Insights data. The default is 7 days. The following values are valid:</p> <ul> <li> <p>7</p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23</p> </li> <li> <p>731</p> </li> </ul> <p>For example, the following values are valid:</p> <ul> <li> <p>93 (3 months * 31)</p> </li> <li> <p>341 (11 months * 31)</p> </li> <li> <p>589 (19 months * 31)</p> </li> <li> <p>731</p> </li> </ul> <p>If you specify a retention period such as 94, which isn't a valid value, RDS issues an error.</p>",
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
              'The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
          }),
      )
      .exactOptional(),
    UseDefaultProcessorFeatures: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether the DB instance class of the DB instance uses its default processor features.',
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
              'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
          }),
      )
      .exactOptional(),
    ManageMasterUserPassword: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MasterUserSecretKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RestoreDBInstanceFromS3Message' })

export type RestoreDBInstanceFromS3Message = z.infer<typeof RestoreDBInstanceFromS3MessageSchema>

export const RestoreDBInstanceToPointInTimeMessageSchema = z
  .object({
    SourceDBInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the source DB instance from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetDBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the new DB instance to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
        }),
    ),
    RestoreTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The date and time to restore from.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Can't be specified if the <code>UseLatestRestorableTime</code> parameter is enabled</p> </li> </ul> <p>Example: <code>2009-09-07T23:45:00Z</code> </p>",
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
              "<p>A value that indicates whether the DB instance is restored from the latest backup time. By default, the DB instance isn't restored from the latest backup time.</p> <p>Constraints: Can't be specified if the <code>RestoreTime</code> parameter is provided.</p>",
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
              '<p>The compute and memory capacity of the Amazon RDS DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Default: The same DBInstanceClass as the original DB instance.</p>',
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
              '<p>The port number on which the database accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB instance.</p>',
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
              "<p>The Availability Zone (AZ) where the DB instance will be created.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>Example: <code>us-east-1a</code> </p>",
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
              '<p>The DB subnet group name to use for the new instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
              "<p>A value that indicates whether the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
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
              "<p>A value that indicates whether minor version upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>License model information for the restored DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Same as source.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>",
          }),
      )
      .exactOptional(),
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The database name for the restored DB instance.</p> <note> <p>This parameter isn't supported for the MySQL or MariaDB engines. It also doesn't apply to RDS Custom.</p> </note>",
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
              "<p>The database engine to use for the new instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>",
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
              "<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.</p> <p>Constraints: Must be an integer greater than 1000.</p> <p> <b>SQL Server</b> </p> <p>Setting the IOPS value for the SQL Server database engine isn't supported.</p>",
          }),
      )
      .exactOptional(),
    OptionGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the option group to be used for the restored DB instance.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              'A value that indicates whether to copy all tags from the restored DB instance to snapshots of the DB instance. By default, tags are not copied.',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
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
              "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the Active Directory directory ID to restore the DB instance in. Create the domain before running this command. Currently, you can create only the MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
              "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          }),
      )
      .exactOptional(),
    DomainFqdn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainOu: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          }),
      )
      .exactOptional(),
    DomainAuthSecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>",
          }),
      )
      .exactOptional(),
    DomainDnsIps: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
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
              '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
              '<p>The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    ProcessorFeatures: z
      .intersection(
        ProcessorFeatureListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    UseDefaultProcessorFeatures: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
              "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then the default <code>DBParameterGroup</code> for the specified DB engine is used.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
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
              'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          }),
      )
      .exactOptional(),
    SourceDbiResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The resource ID of the source DB instance from which to restore.',
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    SourceDBInstanceAutomatedBackupsArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the replicated automated backups from which to restore, for example, <code>arn:aws:rds:useast-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          }),
      )
      .exactOptional(),
    EnableCustomerOwnedIp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomIamInstanceProfile: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
          }),
      )
      .exactOptional(),
    BackupTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies where automated backups and manual snapshots are stored for the restored DB instance.</p> <p>Possible values are <code>outposts</code> (Amazon Web Services Outposts) and <code>region</code> (Amazon Web Services Region). The default is <code>region</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    StorageThroughput: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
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
              '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RestoreDBInstanceToPointInTimeMessage' })

export type RestoreDBInstanceToPointInTimeMessage = z.infer<
  typeof RestoreDBInstanceToPointInTimeMessageSchema
>

export const RevokeDBSecurityGroupIngressMessageSchema = z
  .object({
    DBSecurityGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DB security group to revoke ingress from.' }),
    ),
    CIDRIP: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The IP range to revoke access from. Must be a valid CIDR range. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code>, <code>EC2SecurityGroupId</code> and <code>EC2SecurityGroupOwnerId</code> can't be provided.",
          }),
      )
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the EC2 security group to revoke access from. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          }),
      )
      .exactOptional(),
    EC2SecurityGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The id of the EC2 security group to revoke access from. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          }),
      )
      .exactOptional(),
    EC2SecurityGroupOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account number of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID isn't an acceptable value. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })
  .meta({ ref: 'RevokeDBSecurityGroupIngressMessage' })

export type RevokeDBSecurityGroupIngressMessage = z.infer<
  typeof RevokeDBSecurityGroupIngressMessageSchema
>

export const StartActivityStreamRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the DB cluster, for example, <code>arn:aws:rds:us-east-1:12345667890:cluster:das-cluster</code>.',
        }),
    ),
    Mode: z.intersection(
      ActivityStreamModeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the mode of the database activity stream. Database events such as a change or access generate an activity stream event. The database session can handle these events either synchronously or asynchronously.',
        }),
    ),
    KmsKeyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services KMS key identifier for encrypting messages in the database activity stream. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.',
        }),
    ),
    ApplyImmediately: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the database activity stream is to start as soon as possible, regardless of the maintenance window for the database.',
          }),
      )
      .exactOptional(),
    EngineNativeAuditFieldsIncluded: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the database activity stream includes engine-native audit fields. This option applies to an Oracle or Microsoft SQL Server DB instance. By default, no engine-native audit fields are included.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartActivityStreamRequest' })

export type StartActivityStreamRequest = z.infer<typeof StartActivityStreamRequestSchema>

export const StartDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The DB cluster identifier of the Amazon Aurora DB cluster to be started. This parameter is stored as a lowercase string.',
        }),
    ),
  })
  .meta({ ref: 'StartDBClusterMessage' })

export type StartDBClusterMessage = z.infer<typeof StartDBClusterMessageSchema>

export const StartDBInstanceAutomatedBackupsReplicationMessageSchema = z
  .object({
    SourceDBInstanceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the source DB instance for the replicated automated backups, for example, <code>arn:aws:rds:us-west-2:123456789012:db:mydatabase</code>.',
        }),
    ),
    BackupRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The retention period for the replicated automated backups.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services KMS key identifier for encryption of the replicated automated backups. The KMS key ID is the Amazon Resource Name (ARN) for the KMS encryption key in the destination Amazon Web Services Region, for example, <code>arn:aws:kms:us-east-1:123456789012:key/AKIAIOSFODNN7EXAMPLE</code>.',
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
              '<p>In an Amazon Web Services GovCloud (US) Region, an URL that contains a Signature Version 4 signed request for the <code>StartDBInstanceAutomatedBackupsReplication</code> operation to call in the Amazon Web Services Region of the source DB instance. The presigned URL must be a valid request for the <code>StartDBInstanceAutomatedBackupsReplication</code> API operation that can run in the Amazon Web Services Region that contains the source DB instance.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartDBInstanceAutomatedBackupsReplicationMessage' })

export type StartDBInstanceAutomatedBackupsReplicationMessage = z.infer<
  typeof StartDBInstanceAutomatedBackupsReplicationMessageSchema
>

export const StartDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The user-supplied instance identifier.' }),
    ),
  })
  .meta({ ref: 'StartDBInstanceMessage' })

export type StartDBInstanceMessage = z.infer<typeof StartDBInstanceMessageSchema>

export const StartExportTaskMessageSchema = z
  .object({
    ExportTaskIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier for the export task. This ID isn't an identifier for the Amazon S3 bucket where the data is to be exported.",
        }),
    ),
    SourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the snapshot or cluster to export to Amazon S3.',
        }),
    ),
    S3BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket to export the snapshot or cluster data to.',
        }),
    ),
    IamRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the IAM role to use for writing to the Amazon S3 bucket when exporting a snapshot or cluster.</p> <p>In the IAM policy attached to your IAM role, include the following required actions to allow the transfer of files from Amazon RDS or Amazon Aurora to an S3 bucket:</p> <ul> <li> <p>s3:PutObject*</p> </li> <li> <p>s3:GetObject*</p> </li> <li> <p>s3:ListBucket</p> </li> <li> <p>s3:DeleteObject*</p> </li> <li> <p>s3:GetBucketLocation </p> </li> </ul> <p>In the policy, include the resources to identify the S3 bucket and objects in the bucket. The following list of resources shows the Amazon Resource Name (ARN) format for accessing S3:</p> <ul> <li> <p> <code>arn:aws:s3:::<i>your-s3-bucket</i> </code> </p> </li> <li> <p> <code>arn:aws:s3:::<i>your-s3-bucket</i>/*</code> </p> </li> </ul>',
        }),
    ),
    KmsKeyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services KMS key to use to encrypt the data exported to Amazon S3. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. The caller of this operation must be authorized to run the following operations. These can be set in the Amazon Web Services KMS key policy:</p> <ul> <li> <p>kms:Encrypt</p> </li> <li> <p>kms:Decrypt</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:GenerateDataKeyWithoutPlaintext</p> </li> <li> <p>kms:ReEncryptFrom</p> </li> <li> <p>kms:ReEncryptTo</p> </li> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:RetireGrant</p> </li> </ul>',
        }),
    ),
    S3Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket prefix to use as the file name and path of the exported data.',
          }),
      )
      .exactOptional(),
    ExportOnly: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data to be exported from the snapshot or cluster. If this parameter is not provided, all of the data is exported. Valid values are the following:</p> <ul> <li> <p> <code>database</code> - Export all the data from a specified database.</p> </li> <li> <p> <code>database.table</code> <i>table-name</i> - Export a table of the snapshot or cluster. This format is valid only for RDS for MySQL, RDS for MariaDB, and Aurora MySQL.</p> </li> <li> <p> <code>database.schema</code> <i>schema-name</i> - Export a database schema of the snapshot or cluster. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> <li> <p> <code>database.schema.table</code> <i>table-name</i> - Export a table of the database schema. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartExportTaskMessage' })

export type StartExportTaskMessage = z.infer<typeof StartExportTaskMessageSchema>

export const StopActivityStreamRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the DB cluster for the database activity stream. For example, <code>arn:aws:rds:us-east-1:12345667890:cluster:das-cluster</code>.',
        }),
    ),
    ApplyImmediately: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether or not the database activity stream is to stop as soon as possible, regardless of the maintenance window for the database.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopActivityStreamRequest' })

export type StopActivityStreamRequest = z.infer<typeof StopActivityStreamRequestSchema>

export const StopDBClusterMessageSchema = z
  .object({
    DBClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The DB cluster identifier of the Amazon Aurora DB cluster to be stopped. This parameter is stored as a lowercase string.',
        }),
    ),
  })
  .meta({ ref: 'StopDBClusterMessage' })

export type StopDBClusterMessage = z.infer<typeof StopDBClusterMessageSchema>

export const StopDBInstanceAutomatedBackupsReplicationMessageSchema = z
  .object({
    SourceDBInstanceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the source DB instance for which to stop replicating automate backups, for example, <code>arn:aws:rds:us-west-2:123456789012:db:mydatabase</code>.',
        }),
    ),
  })
  .meta({ ref: 'StopDBInstanceAutomatedBackupsReplicationMessage' })

export type StopDBInstanceAutomatedBackupsReplicationMessage = z.infer<
  typeof StopDBInstanceAutomatedBackupsReplicationMessageSchema
>

export const StopDBInstanceMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The user-supplied instance identifier.' }),
    ),
    DBSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-supplied instance identifier of the DB Snapshot created immediately before the DB instance is stopped.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopDBInstanceMessage' })

export type StopDBInstanceMessage = z.infer<typeof StopDBInstanceMessageSchema>

export const SwitchoverTimeoutSchema = z.int().min(30).meta({ ref: 'SwitchoverTimeout' })

export type SwitchoverTimeout = z.infer<typeof SwitchoverTimeoutSchema>

export const SwitchoverBlueGreenDeploymentRequestSchema = z
  .object({
    BlueGreenDeploymentIdentifier: z.intersection(
      BlueGreenDeploymentIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the blue/green deployment.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>',
        }),
    ),
    SwitchoverTimeout: z
      .intersection(
        SwitchoverTimeoutSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time, in seconds, for the switchover to complete.</p> <p>Default: 300</p> <p>If the switchover takes longer than the specified duration, then any changes are rolled back, and no changes are made to the environments.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SwitchoverBlueGreenDeploymentRequest' })

export type SwitchoverBlueGreenDeploymentRequest = z.infer<
  typeof SwitchoverBlueGreenDeploymentRequestSchema
>

export const SwitchoverReadReplicaMessageSchema = z
  .object({
    DBInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DB instance identifier of the current standby database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identiﬁer of an existing Oracle read replica DB instance.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'SwitchoverReadReplicaMessage' })

export type SwitchoverReadReplicaMessage = z.infer<typeof SwitchoverReadReplicaMessageSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
