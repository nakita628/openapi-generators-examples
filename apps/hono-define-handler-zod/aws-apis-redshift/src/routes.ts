import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string().max(2147483647)

export type String = z.infer<typeof StringSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const RecurringChargeSchema = z
  .object({
    RecurringChargeAmount: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The amount charged per the period of time specified by the recurring charge frequency.',
          }),
      )
      .exactOptional(),
    RecurringChargeFrequency: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The frequency at which the recurring charge amount is applied.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recurring charge.' })

export type RecurringCharge = z.infer<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = z.array(z.intersection(RecurringChargeSchema, z.any()))

export type RecurringChargeList = z.infer<typeof RecurringChargeListSchema>

export const ReservedNodeOfferingTypeSchema = z.enum(['Regular', 'Upgradable'])

export type ReservedNodeOfferingType = z.infer<typeof ReservedNodeOfferingTypeSchema>

export const ReservedNodeSchema = z
  .object({
    ReservedNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the reservation.' }),
      )
      .exactOptional(),
    ReservedNodeOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the reserved node offering.' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type of the reserved node.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time the reservation started. You purchase a reserved node offering for a duration. This is the start time of that duration.',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration of the node reservation in seconds.' }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'The fixed cost Amazon Redshift charges you for this reserved node.',
          }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'The hourly rate Amazon Redshift charges you for this reserved node.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The currency code for the reserved cluster.' }),
      )
      .exactOptional(),
    NodeCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of reserved compute nodes.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the reserved compute node.</p> <p>Possible Values:</p> <ul> <li> <p>pending-payment-This reserved node has recently been purchased, and the sale has been approved, but payment has not yet been confirmed.</p> </li> <li> <p>active-This reserved node is owned by the caller and is available for use.</p> </li> <li> <p>payment-failed-Payment failed for the purchase attempt.</p> </li> <li> <p>retired-The reserved node is no longer available. </p> </li> <li> <p>exchanging-The owner is exchanging the reserved node for another reserved node.</p> </li> </ul>',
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
              'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
          }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z.any().meta({ description: 'The recurring charges for the reserved node.' }),
      )
      .exactOptional(),
    ReservedNodeOfferingType: z
      .intersection(ReservedNodeOfferingTypeSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a reserved node. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. ',
  })

export type ReservedNode = z.infer<typeof ReservedNodeSchema>

export const AcceptReservedNodeExchangeOutputMessageSchema = z.object({
  ExchangedReservedNode: z
    .intersection(ReservedNodeSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type AcceptReservedNodeExchangeOutputMessage = z.infer<
  typeof AcceptReservedNodeExchangeOutputMessageSchema
>

export const ReservedNodeNotFoundFaultSchema = z.any()

export type ReservedNodeNotFoundFault = z.infer<typeof ReservedNodeNotFoundFaultSchema>

export const InvalidReservedNodeStateFaultSchema = z.any()

export type InvalidReservedNodeStateFault = z.infer<typeof InvalidReservedNodeStateFaultSchema>

export const ReservedNodeAlreadyMigratedFaultSchema = z.any()

export type ReservedNodeAlreadyMigratedFault = z.infer<
  typeof ReservedNodeAlreadyMigratedFaultSchema
>

export const ReservedNodeOfferingNotFoundFaultSchema = z.any()

export type ReservedNodeOfferingNotFoundFault = z.infer<
  typeof ReservedNodeOfferingNotFoundFaultSchema
>

export const UnsupportedOperationFaultSchema = z.any()

export type UnsupportedOperationFault = z.infer<typeof UnsupportedOperationFaultSchema>

export const DependentServiceUnavailableFaultSchema = z.any()

export type DependentServiceUnavailableFault = z.infer<
  typeof DependentServiceUnavailableFaultSchema
>

export const ReservedNodeAlreadyExistsFaultSchema = z.any()

export type ReservedNodeAlreadyExistsFault = z.infer<typeof ReservedNodeAlreadyExistsFaultSchema>

export const PartnerIntegrationDatabaseNameSchema = z
  .string()
  .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
  .max(127)

export type PartnerIntegrationDatabaseName = z.infer<typeof PartnerIntegrationDatabaseNameSchema>

export const PartnerIntegrationPartnerNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-_]+$/)
  .max(255)

export type PartnerIntegrationPartnerName = z.infer<typeof PartnerIntegrationPartnerNameSchema>

export const PartnerIntegrationOutputMessageSchema = z.object({
  DatabaseName: z
    .intersection(
      PartnerIntegrationDatabaseNameSchema,
      z
        .any()
        .meta({ description: 'The name of the database that receives data from the partner.' }),
    )
    .exactOptional(),
  PartnerName: z
    .intersection(
      PartnerIntegrationPartnerNameSchema,
      z.any().meta({ description: 'The name of the partner that is authorized to send data.' }),
    )
    .exactOptional(),
})

export type PartnerIntegrationOutputMessage = z.infer<typeof PartnerIntegrationOutputMessageSchema>

export const PartnerNotFoundFaultSchema = z.any()

export type PartnerNotFoundFault = z.infer<typeof PartnerNotFoundFaultSchema>

export const ClusterNotFoundFaultSchema = z.any()

export type ClusterNotFoundFault = z.infer<typeof ClusterNotFoundFaultSchema>

export const UnauthorizedPartnerIntegrationFaultSchema = z.any()

export type UnauthorizedPartnerIntegrationFault = z.infer<
  typeof UnauthorizedPartnerIntegrationFaultSchema
>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DataShareStatusSchema = z.enum([
  'ACTIVE',
  'PENDING_AUTHORIZATION',
  'AUTHORIZED',
  'DEAUTHORIZED',
  'REJECTED',
  'AVAILABLE',
])

export type DataShareStatus = z.infer<typeof DataShareStatusSchema>

export const DataShareAssociationSchema = z
  .object({
    ConsumerIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the consumer accounts that have an association with a producer datashare.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DataShareStatusSchema,
        z.any().meta({ description: 'The status of the datashare that is associated.' }),
      )
      .exactOptional(),
    ConsumerRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region of the consumer accounts that have an association with a producer datashare.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The creation date of the datashare that is associated.' }),
      )
      .exactOptional(),
    StatusChangeDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The status change data of the datashare that is associated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The association of a datashare from a producer account with a data consumer. ',
  })

export type DataShareAssociation = z.infer<typeof DataShareAssociationSchema>

export const DataShareAssociationListSchema = z.array(DataShareAssociationSchema)

export type DataShareAssociationList = z.infer<typeof DataShareAssociationListSchema>

export const DataShareSchema = z.object({
  DataShareArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that references the datashare that is owned by a specific namespace of the producer cluster. A datashare ARN is in the <code>arn:aws:redshift:{region}:{account-id}:{datashare}:{namespace-guid}/{datashare-name}</code> format.',
        }),
    )
    .exactOptional(),
  ProducerArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the producer.' }),
    )
    .exactOptional(),
  AllowPubliclyAccessibleConsumers: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies whether the datashare can be shared to a publicly accessible cluster.',
        }),
    )
    .exactOptional(),
  DataShareAssociations: z
    .intersection(
      DataShareAssociationListSchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies when the datashare has an association between producer and data consumers.',
        }),
    )
    .exactOptional(),
  ManagedBy: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of a datashare to show its managing entity.' }),
    )
    .exactOptional(),
})

export type DataShare = z.infer<typeof DataShareSchema>

export const InvalidDataShareFaultSchema = z.any()

export type InvalidDataShareFault = z.infer<typeof InvalidDataShareFaultSchema>

export const InvalidNamespaceFaultSchema = z.any()

export type InvalidNamespaceFault = z.infer<typeof InvalidNamespaceFaultSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key, or name, for the resource tag.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value for the resource tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'A tag consisting of a name/value pair for a resource.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagList = z.infer<typeof TagListSchema>

export const EC2SecurityGroupSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the EC2 security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the EC2 Security Group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the EC2 security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon EC2 security group.' })

export type EC2SecurityGroup = z.infer<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = z.array(z.intersection(EC2SecurityGroupSchema, z.any()))

export type EC2SecurityGroupList = z.infer<typeof EC2SecurityGroupListSchema>

export const IPRangeSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the IP range, for example, "authorized".' }),
      )
      .exactOptional(),
    CIDRIP: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The IP range in Classless Inter-Domain Routing (CIDR) notation.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the IP range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an IP range used in a security group.' })

export type IPRange = z.infer<typeof IPRangeSchema>

export const IPRangeListSchema = z.array(z.intersection(IPRangeSchema, z.any()))

export type IPRangeList = z.infer<typeof IPRangeListSchema>

export const ClusterSecurityGroupSchema = z
  .object({
    ClusterSecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cluster security group to which the operation was applied.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroups: z
      .intersection(
        EC2SecurityGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of EC2 security groups that are permitted to access clusters associated with this cluster security group.',
          }),
      )
      .exactOptional(),
    IPRanges: z
      .intersection(
        IPRangeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of IP ranges (CIDR blocks) that are permitted to access clusters associated with this cluster security group.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a security group.' })

export type ClusterSecurityGroup = z.infer<typeof ClusterSecurityGroupSchema>

export const AuthorizeClusterSecurityGroupIngressResultSchema = z.object({
  ClusterSecurityGroup: ClusterSecurityGroupSchema.exactOptional(),
})

export type AuthorizeClusterSecurityGroupIngressResult = z.infer<
  typeof AuthorizeClusterSecurityGroupIngressResultSchema
>

export const ClusterSecurityGroupNotFoundFaultSchema = z.any()

export type ClusterSecurityGroupNotFoundFault = z.infer<
  typeof ClusterSecurityGroupNotFoundFaultSchema
>

export const InvalidClusterSecurityGroupStateFaultSchema = z.any()

export type InvalidClusterSecurityGroupStateFault = z.infer<
  typeof InvalidClusterSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = z.any()

export type AuthorizationAlreadyExistsFault = z.infer<typeof AuthorizationAlreadyExistsFaultSchema>

export const AuthorizationQuotaExceededFaultSchema = z.any()

export type AuthorizationQuotaExceededFault = z.infer<typeof AuthorizationQuotaExceededFaultSchema>

export const AuthorizationStatusSchema = z.enum(['Authorized', 'Revoking'])

export type AuthorizationStatus = z.infer<typeof AuthorizationStatusSchema>

export const VpcIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type VpcIdentifierList = z.infer<typeof VpcIdentifierListSchema>

export const EndpointAuthorizationSchema = z
  .object({
    Grantor: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID of the cluster owner.' }),
      )
      .exactOptional(),
    Grantee: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID of the grantee of the cluster.',
          }),
      )
      .exactOptional(),
    ClusterIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The cluster identifier.' }))
      .exactOptional(),
    AuthorizeTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time (UTC) when the authorization was created.' }),
      )
      .exactOptional(),
    ClusterStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the cluster.' }))
      .exactOptional(),
    Status: z
      .intersection(
        AuthorizationStatusSchema,
        z.any().meta({ description: 'The status of the authorization action.' }),
      )
      .exactOptional(),
    AllowedAllVPCs: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether all VPCs in the grantee account are allowed access to the cluster.',
          }),
      )
      .exactOptional(),
    AllowedVPCs: z
      .intersection(
        VpcIdentifierListSchema,
        z.any().meta({ description: 'The VPCs allowed access to the cluster.' }),
      )
      .exactOptional(),
    EndpointCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of Redshift-managed VPC endpoints created for the authorization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an endpoint authorization for authorizing Redshift-managed VPC endpoint access to a cluster across Amazon Web Services accounts.',
  })

export type EndpointAuthorization = z.infer<typeof EndpointAuthorizationSchema>

export const EndpointAuthorizationsPerClusterLimitExceededFaultSchema = z.any()

export type EndpointAuthorizationsPerClusterLimitExceededFault = z.infer<
  typeof EndpointAuthorizationsPerClusterLimitExceededFaultSchema
>

export const EndpointAuthorizationAlreadyExistsFaultSchema = z.any()

export type EndpointAuthorizationAlreadyExistsFault = z.infer<
  typeof EndpointAuthorizationAlreadyExistsFaultSchema
>

export const InvalidAuthorizationStateFaultSchema = z.any()

export type InvalidAuthorizationStateFault = z.infer<typeof InvalidAuthorizationStateFaultSchema>

export const InvalidClusterStateFaultSchema = z.any()

export type InvalidClusterStateFault = z.infer<typeof InvalidClusterStateFaultSchema>

export const AccountWithRestoreAccessSchema = z
  .object({
    AccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an Amazon Web Services account authorized to restore a snapshot.',
          }),
      )
      .exactOptional(),
    AccountAlias: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an Amazon Web Services support account authorized to restore a snapshot. For Amazon Web Services Support, the identifier is <code>amazon-redshift-support</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Web Services account authorized to restore a snapshot.',
  })

export type AccountWithRestoreAccess = z.infer<typeof AccountWithRestoreAccessSchema>

export const AccountsWithRestoreAccessListSchema = z.array(
  z.intersection(AccountWithRestoreAccessSchema, z.any()),
)

export type AccountsWithRestoreAccessList = z.infer<typeof AccountsWithRestoreAccessListSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const RestorableNodeTypeListSchema = z.array(z.intersection(StringSchema, z.any()))

export type RestorableNodeTypeList = z.infer<typeof RestorableNodeTypeListSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const SnapshotSchema = z
  .object({
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The snapshot identifier that is provided in the request.' }),
      )
      .exactOptional(),
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The identifier of the cluster for which the snapshot was taken.' }),
      )
      .exactOptional(),
    SnapshotCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time (in UTC format) when Amazon Redshift began the snapshot. A snapshot contains a copy of the cluster data as of this exact time.',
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
              '<p>The snapshot status. The value of the status depends on the API operation used: </p> <ul> <li> <p> <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> returns status as "creating". </p> </li> <li> <p> <a>DescribeClusterSnapshots</a> returns status as "creating", "available", "final snapshot", or "failed".</p> </li> <li> <p> <a>DeleteClusterSnapshot</a> returns status as "deleted".</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port that the cluster is listening on.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone in which the cluster was created.' }),
      )
      .exactOptional(),
    ClusterCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time (UTC) when the cluster was originally created.' }),
      )
      .exactOptional(),
    MasterUsername: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The admin user name for the cluster.' }),
      )
      .exactOptional(),
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the Amazon Redshift engine that is running on the cluster.',
          }),
      )
      .exactOptional(),
    EngineFullVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster version of the cluster used to create the snapshot. For example, 1.0.15503. ',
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
              'The snapshot type. Snapshots created using <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> are of type "manual". ',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type of the nodes in the cluster.' }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of nodes in the cluster.' }),
      )
      .exactOptional(),
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the database that was created when the cluster was created.',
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
              'The VPC identifier of the cluster if the snapshot is from a cluster in a VPC. Otherwise, this field is not in the output.',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'If <code>true</code>, the data in the snapshot is encrypted at rest.',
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
              'The Key Management Service (KMS) key ID of the encryption key that was used to encrypt data in the cluster from which the snapshot was taken.',
          }),
      )
      .exactOptional(),
    EncryptedWithHSM: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean that indicates whether the snapshot data is encrypted using the HSM keys of the source cluster. <code>true</code> indicates that the data is encrypted using HSM keys.',
          }),
      )
      .exactOptional(),
    AccountsWithRestoreAccess: z
      .intersection(
        AccountsWithRestoreAccessListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the Amazon Web Services accounts authorized to restore the snapshot. Returns <code>null</code> if no accounts are authorized. Visible only to the snapshot owner. ',
          }),
      )
      .exactOptional(),
    OwnerAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For manual snapshots, the Amazon Web Services account used to create or copy the snapshot. For automatic snapshots, the owner of the cluster. The owner can perform all snapshot actions, such as sharing a manual snapshot.',
          }),
      )
      .exactOptional(),
    TotalBackupSizeInMegaBytes: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The size of the complete set of backup data that would be used to restore the cluster.',
          }),
      )
      .exactOptional(),
    ActualIncrementalBackupSizeInMegaBytes: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The size of the incremental backup.' }),
      )
      .exactOptional(),
    BackupProgressInMegaBytes: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of megabytes that have been transferred to the snapshot backup.',
          }),
      )
      .exactOptional(),
    CurrentBackupRateInMegaBytesPerSecond: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of megabytes per second being transferred to the snapshot backup. Returns <code>0</code> for a completed backup. ',
          }),
      )
      .exactOptional(),
    EstimatedSecondsToCompletion: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The estimate of the time remaining before the snapshot backup will complete. Returns <code>0</code> for a completed backup. ',
          }),
      )
      .exactOptional(),
    ElapsedTimeInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time an in-progress snapshot backup has been running, or the amount of time it took a completed backup to finish.',
          }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source region from which the snapshot was copied.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster snapshot.' }),
      )
      .exactOptional(),
    RestorableNodeTypes: z
      .intersection(
        RestorableNodeTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The list of node types that this cluster snapshot is able to restore into.',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the maintenance track for the snapshot.' }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          }),
      )
      .exactOptional(),
    ManualSnapshotRemainingDays: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of days until a manual snapshot will pass its retention period.',
          }),
      )
      .exactOptional(),
    SnapshotRetentionStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp representing the start of the retention period for the snapshot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a snapshot.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const AuthorizeSnapshotAccessResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type AuthorizeSnapshotAccessResult = z.infer<typeof AuthorizeSnapshotAccessResultSchema>

export const ClusterSnapshotNotFoundFaultSchema = z.any()

export type ClusterSnapshotNotFoundFault = z.infer<typeof ClusterSnapshotNotFoundFaultSchema>

export const DependentServiceRequestThrottlingFaultSchema = z.any()

export type DependentServiceRequestThrottlingFault = z.infer<
  typeof DependentServiceRequestThrottlingFaultSchema
>

export const InvalidClusterSnapshotStateFaultSchema = z.any()

export type InvalidClusterSnapshotStateFault = z.infer<
  typeof InvalidClusterSnapshotStateFaultSchema
>

export const LimitExceededFaultSchema = z.any()

export type LimitExceededFault = z.infer<typeof LimitExceededFaultSchema>

export const SnapshotIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SnapshotIdentifierList = z.infer<typeof SnapshotIdentifierListSchema>

export const SnapshotErrorMessageSchema = z
  .object({
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the snapshot returning the error.' }),
      )
      .exactOptional(),
    SnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the cluster.' }),
      )
      .exactOptional(),
    FailureCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The failure code for the error.' }))
      .exactOptional(),
    FailureReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The text message describing the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the errors returned by a snapshot.' })

export type SnapshotErrorMessage = z.infer<typeof SnapshotErrorMessageSchema>

export const BatchSnapshotOperationErrorListSchema = z.array(
  z.intersection(SnapshotErrorMessageSchema, z.any()),
)

export type BatchSnapshotOperationErrorList = z.infer<typeof BatchSnapshotOperationErrorListSchema>

export const BatchDeleteClusterSnapshotsResultSchema = z.object({
  Resources: z
    .intersection(
      SnapshotIdentifierListSchema,
      z.any().meta({ description: 'A list of the snapshot identifiers that were deleted. ' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchSnapshotOperationErrorListSchema,
      z.any().meta({ description: 'A list of any errors returned.' }),
    )
    .exactOptional(),
})

export type BatchDeleteClusterSnapshotsResult = z.infer<
  typeof BatchDeleteClusterSnapshotsResultSchema
>

export const DeleteClusterSnapshotMessageSchema = z
  .object({
    SnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the manual snapshot to be deleted.</p> <p>Constraints: Must be the name of an existing snapshot that is in the <code>available</code>, <code>failed</code>, or <code>cancelled</code> state.</p>',
        }),
    ),
    SnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints: Must be the name of valid cluster.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DeleteClusterSnapshotMessage = z.infer<typeof DeleteClusterSnapshotMessageSchema>

export const BatchDeleteRequestSizeExceededFaultSchema = z.any()

export type BatchDeleteRequestSizeExceededFault = z.infer<
  typeof BatchDeleteRequestSizeExceededFaultSchema
>

export const BatchSnapshotOperationErrorsSchema = z.array(
  z.intersection(SnapshotErrorMessageSchema, z.any()),
)

export type BatchSnapshotOperationErrors = z.infer<typeof BatchSnapshotOperationErrorsSchema>

export const BatchModifyClusterSnapshotsOutputMessageSchema = z.object({
  Resources: z
    .intersection(
      SnapshotIdentifierListSchema,
      z.any().meta({ description: 'A list of the snapshots that were modified.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      BatchSnapshotOperationErrorsSchema,
      z.any().meta({ description: 'A list of any errors returned.' }),
    )
    .exactOptional(),
})

export type BatchModifyClusterSnapshotsOutputMessage = z.infer<
  typeof BatchModifyClusterSnapshotsOutputMessageSchema
>

export const InvalidRetentionPeriodFaultSchema = z.any()

export type InvalidRetentionPeriodFault = z.infer<typeof InvalidRetentionPeriodFaultSchema>

export const BatchModifyClusterSnapshotsLimitExceededFaultSchema = z.any()

export type BatchModifyClusterSnapshotsLimitExceededFault = z.infer<
  typeof BatchModifyClusterSnapshotsLimitExceededFaultSchema
>

export const ImportTablesCompletedSchema = z.array(StringSchema)

export type ImportTablesCompleted = z.infer<typeof ImportTablesCompletedSchema>

export const ImportTablesInProgressSchema = z.array(StringSchema)

export type ImportTablesInProgress = z.infer<typeof ImportTablesInProgressSchema>

export const ImportTablesNotStartedSchema = z.array(StringSchema)

export type ImportTablesNotStarted = z.infer<typeof ImportTablesNotStartedSchema>

export const DoubleOptionalSchema = z.number()

export type DoubleOptional = z.infer<typeof DoubleOptionalSchema>

export const LongOptionalSchema = z.int()

export type LongOptional = z.infer<typeof LongOptionalSchema>

export const ResizeProgressMessageSchema = z
  .object({
    TargetNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The node type that the cluster will have after the resize operation is complete.',
          }),
      )
      .exactOptional(),
    TargetNumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of nodes that the cluster will have after the resize operation is complete.',
          }),
      )
      .exactOptional(),
    TargetClusterType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cluster type after the resize operation is complete.</p> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p>',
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
              '<p>The status of the resize operation.</p> <p>Valid Values: <code>NONE</code> | <code>IN_PROGRESS</code> | <code>FAILED</code> | <code>SUCCEEDED</code> | <code>CANCELLING</code> </p>',
          }),
      )
      .exactOptional(),
    ImportTablesCompleted: z
      .intersection(
        ImportTablesCompletedSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of tables that have been completely imported .</p> <p>Valid Values: List of table names.</p>',
          }),
      )
      .exactOptional(),
    ImportTablesInProgress: z
      .intersection(
        ImportTablesInProgressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of tables that are being currently imported.</p> <p>Valid Values: List of table names.</p>',
          }),
      )
      .exactOptional(),
    ImportTablesNotStarted: z
      .intersection(
        ImportTablesNotStartedSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of tables that have not been yet imported.</p> <p>Valid Values: List of table names</p>',
          }),
      )
      .exactOptional(),
    AvgResizeRateInMegaBytesPerSecond: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The average rate of the resize operation over the last few minutes, measured in megabytes per second. After the resize operation completes, this value shows the average rate of the entire resize operation.',
          }),
      )
      .exactOptional(),
    TotalResizeDataInMegaBytes: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The estimated total amount of data, in megabytes, on the cluster before the resize operation began.',
          }),
      )
      .exactOptional(),
    ProgressInMegaBytes: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'While the resize operation is in progress, this value shows the current amount of data, in megabytes, that has been processed so far. When the resize operation is complete, this value shows the total amount of data, in megabytes, on the cluster, which may be more or less than TotalResizeDataInMegaBytes (the estimated total amount of data before resize).',
          }),
      )
      .exactOptional(),
    ElapsedTimeInSeconds: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of seconds that have elapsed since the resize operation began. After the resize operation completes, this value shows the total actual time, in seconds, for the resize operation.',
          }),
      )
      .exactOptional(),
    EstimatedTimeToCompletionInSeconds: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The estimated time remaining, in seconds, until the resize operation is complete. This value is calculated based on the average resize rate and the estimated amount of data remaining to be processed. Once the resize operation is complete, this value will be 0.',
          }),
      )
      .exactOptional(),
    ResizeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An enum with possible values of <code>ClassicResize</code> and <code>ElasticResize</code>. These values describe the type of resize operation being performed. ',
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
              'An optional string to provide additional details about the resize action.',
          }),
      )
      .exactOptional(),
    TargetEncryptionType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of encryption for the cluster after the resize is complete.</p> <p>Possible values are <code>KMS</code> and <code>None</code>. </p>',
          }),
      )
      .exactOptional(),
    DataTransferProgressPercent: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description: 'The percent of data transferred from source cluster to target cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the result of a cluster resize operation.' })

export type ResizeProgressMessage = z.infer<typeof ResizeProgressMessageSchema>

export const ResizeNotFoundFaultSchema = z.any()

export type ResizeNotFoundFault = z.infer<typeof ResizeNotFoundFaultSchema>

export const CopyClusterSnapshotResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type CopyClusterSnapshotResult = z.infer<typeof CopyClusterSnapshotResultSchema>

export const ClusterSnapshotAlreadyExistsFaultSchema = z.any()

export type ClusterSnapshotAlreadyExistsFault = z.infer<
  typeof ClusterSnapshotAlreadyExistsFaultSchema
>

export const ClusterSnapshotQuotaExceededFaultSchema = z.any()

export type ClusterSnapshotQuotaExceededFault = z.infer<
  typeof ClusterSnapshotQuotaExceededFaultSchema
>

export const AuthenticationProfileNameStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-]+$/)
  .max(63)

export type AuthenticationProfileNameString = z.infer<typeof AuthenticationProfileNameStringSchema>

export const CreateAuthenticationProfileResultSchema = z.object({
  AuthenticationProfileName: z
    .intersection(
      AuthenticationProfileNameStringSchema,
      z.any().meta({ description: 'The name of the authentication profile that was created.' }),
    )
    .exactOptional(),
  AuthenticationProfileContent: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The content of the authentication profile in JSON format.' }),
    )
    .exactOptional(),
})

export type CreateAuthenticationProfileResult = z.infer<
  typeof CreateAuthenticationProfileResultSchema
>

export const AuthenticationProfileAlreadyExistsFaultSchema = z.any()

export type AuthenticationProfileAlreadyExistsFault = z.infer<
  typeof AuthenticationProfileAlreadyExistsFaultSchema
>

export const AuthenticationProfileQuotaExceededFaultSchema = z.any()

export type AuthenticationProfileQuotaExceededFault = z.infer<
  typeof AuthenticationProfileQuotaExceededFaultSchema
>

export const InvalidAuthenticationProfileRequestFaultSchema = z.any()

export type InvalidAuthenticationProfileRequestFault = z.infer<
  typeof InvalidAuthenticationProfileRequestFaultSchema
>

export const NetworkInterfaceSchema = z
  .object({
    NetworkInterfaceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network interface identifier. ' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(StringSchema, z.any().meta({ description: 'The subnet identifier. ' }))
      .exactOptional(),
    PrivateIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The IPv4 address of the network interface within the subnet. ' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(StringSchema, z.any().meta({ description: 'The Availability Zone. ' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a network interface. ' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkInterfaceListSchema = z.array(z.intersection(NetworkInterfaceSchema, z.any()))

export type NetworkInterfaceList = z.infer<typeof NetworkInterfaceListSchema>

export const VpcEndpointSchema = z
  .object({
    VpcEndpointId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The connection endpoint ID for connecting an Amazon Redshift cluster through the proxy.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The VPC identifier that the endpoint is associated. ' }),
      )
      .exactOptional(),
    NetworkInterfaces: z
      .intersection(
        NetworkInterfaceListSchema,
        z
          .any()
          .meta({
            description:
              'One or more network interfaces of the endpoint. Also known as an interface endpoint. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.',
  })

export type VpcEndpoint = z.infer<typeof VpcEndpointSchema>

export const VpcEndpointsListSchema = z.array(z.intersection(VpcEndpointSchema, z.any()))

export type VpcEndpointsList = z.infer<typeof VpcEndpointsListSchema>

export const EndpointSchema = z
  .object({
    Address: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the Cluster.' }))
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port that the database engine is listening on.' }),
      )
      .exactOptional(),
    VpcEndpoints: z
      .intersection(
        VpcEndpointsListSchema,
        z.any().meta({ description: 'Describes a connection endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a connection endpoint.' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const ClusterSecurityGroupMembershipSchema = z
  .object({
    ClusterSecurityGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cluster security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the cluster security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a cluster security group.' })

export type ClusterSecurityGroupMembership = z.infer<typeof ClusterSecurityGroupMembershipSchema>

export const ClusterSecurityGroupMembershipListSchema = z.array(
  z.intersection(ClusterSecurityGroupMembershipSchema, z.any()),
)

export type ClusterSecurityGroupMembershipList = z.infer<
  typeof ClusterSecurityGroupMembershipListSchema
>

export const VpcSecurityGroupMembershipSchema = z
  .object({
    VpcSecurityGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the VPC security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the VPC security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the members of a VPC security group.' })

export type VpcSecurityGroupMembership = z.infer<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = z.array(
  z.intersection(VpcSecurityGroupMembershipSchema, z.any()),
)

export type VpcSecurityGroupMembershipList = z.infer<typeof VpcSecurityGroupMembershipListSchema>

export const ClusterParameterStatusSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the parameter that indicates whether the parameter is in sync with the database, waiting for a cluster reboot, or encountered an error when being applied.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The parameter value is in sync with the database.</p> </li> <li> <p> <code>pending-reboot</code>: The parameter value will be applied after the cluster reboots.</p> </li> <li> <p> <code>applying</code>: The parameter value is being applied to the database.</p> </li> <li> <p> <code>invalid-parameter</code>: Cannot apply the parameter value because it has an invalid value or syntax.</p> </li> <li> <p> <code>apply-deferred</code>: The parameter contains static property changes. The changes are deferred until the cluster reboots.</p> </li> <li> <p> <code>apply-error</code>: Cannot connect to the cluster. The parameter change will be applied after the cluster reboots.</p> </li> <li> <p> <code>unknown-error</code>: Cannot apply the parameter change right now. The change will be applied after the cluster reboots.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ParameterApplyErrorDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error that prevented the parameter from being applied to the database.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of a parameter group.' })

export type ClusterParameterStatus = z.infer<typeof ClusterParameterStatusSchema>

export const ClusterParameterStatusListSchema = z.array(ClusterParameterStatusSchema)

export type ClusterParameterStatusList = z.infer<typeof ClusterParameterStatusListSchema>

export const ClusterParameterGroupStatusSchema = z
  .object({
    ParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cluster parameter group.' }),
      )
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of parameter updates.' }))
      .exactOptional(),
    ClusterParameterStatusList: z
      .intersection(
        ClusterParameterStatusListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of parameter statuses.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of a parameter group.' })

export type ClusterParameterGroupStatus = z.infer<typeof ClusterParameterGroupStatusSchema>

export const ClusterParameterGroupStatusListSchema = z.array(
  z.intersection(ClusterParameterGroupStatusSchema, z.any()),
)

export type ClusterParameterGroupStatusList = z.infer<typeof ClusterParameterGroupStatusListSchema>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const PendingModifiedValuesSchema = z
  .object({
    MasterUserPassword: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pending or in-progress change of the admin user password for the cluster.',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The pending or in-progress change of the cluster's node type." }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The pending or in-progress change of the number of nodes in the cluster.',
          }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The pending or in-progress change of the cluster type.' }),
      )
      .exactOptional(),
    ClusterVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The pending or in-progress change of the service version.' }),
      )
      .exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The pending or in-progress change of the automated snapshot retention period.',
          }),
      )
      .exactOptional(),
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The pending or in-progress change of the new identifier for the cluster.',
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
              'The pending or in-progress change of the ability to connect to the cluster from the public network.',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the maintenance track that the cluster will change to during the next maintenance window.',
          }),
      )
      .exactOptional(),
    EncryptionType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The encryption type for a cluster. Possible values are: KMS and None. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes cluster attributes that are in a pending state. A change to one or more the attributes was requested and is in progress or will be applied.',
  })

export type PendingModifiedValues = z.infer<typeof PendingModifiedValuesSchema>

export const RestoreStatusSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the restore action. Returns starting, restoring, completed, or failed.',
          }),
      )
      .exactOptional(),
    CurrentRestoreRateInMegaBytesPerSecond: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of megabytes per second being transferred from the backup storage. Returns the average rate for a completed backup. This field is only updated when you restore to DC2 and DS2 node types. ',
          }),
      )
      .exactOptional(),
    SnapshotSizeInMegaBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The size of the set of snapshot data used to restore the cluster. This field is only updated when you restore to DC2 and DS2 node types. ',
          }),
      )
      .exactOptional(),
    ProgressInMegaBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of megabytes that have been transferred from snapshot storage. This field is only updated when you restore to DC2 and DS2 node types. ',
          }),
      )
      .exactOptional(),
    ElapsedTimeInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time an in-progress restore has been running, or the amount of time it took a completed restore to finish. This field is only updated when you restore to DC2 and DS2 node types. ',
          }),
      )
      .exactOptional(),
    EstimatedTimeToCompletionInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The estimate of the time remaining before the restore will complete. Returns 0 for a completed restore. This field is only updated when you restore to DC2 and DS2 node types. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the status of a cluster restore action. Returns null if the cluster was not created by restoring a snapshot.',
  })

export type RestoreStatus = z.infer<typeof RestoreStatusSchema>

export const DataTransferProgressSchema = z
  .object({
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the status of the cluster. While the transfer is in progress the status is <code>transferringdata</code>.',
          }),
      )
      .exactOptional(),
    CurrentRateInMegaBytesPerSecond: z
      .intersection(
        DoubleOptionalSchema,
        z.any().meta({ description: "Describes the data transfer rate in MB's per second." }),
      )
      .exactOptional(),
    TotalDataInMegaBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'Describes the total amount of data to be transfered in megabytes.',
          }),
      )
      .exactOptional(),
    DataTransferredInMegaBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: "Describes the total amount of data that has been transfered in MB's.",
          }),
      )
      .exactOptional(),
    EstimatedTimeToCompletionInSeconds: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the estimated number of seconds remaining to complete the transfer.',
          }),
      )
      .exactOptional(),
    ElapsedTimeInSeconds: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the number of seconds that have elapsed during the data transfer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the status of a cluster while it is in the process of resizing with an incremental resize.',
  })

export type DataTransferProgress = z.infer<typeof DataTransferProgressSchema>

export const HsmStatusSchema = z
  .object({
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          }),
      )
      .exactOptional(),
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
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
              '<p>Reports whether the Amazon Redshift cluster has finished applying any HSM settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of changes to HSM settings.' })

export type HsmStatus = z.infer<typeof HsmStatusSchema>

export const ClusterSnapshotCopyStatusSchema = z
  .object({
    DestinationRegion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The destination region that snapshots are automatically copied to when cross-region snapshot copy is enabled.',
          }),
      )
      .exactOptional(),
    RetentionPeriod: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of days that automated snapshots are retained in the destination region after they are copied from a source region.',
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that automated snapshots are retained in the destination region after they are copied from a source region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          }),
      )
      .exactOptional(),
    SnapshotCopyGrantName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the snapshot copy grant.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the destination region and retention period that are configured for cross-region snapshot copy.',
  })

export type ClusterSnapshotCopyStatus = z.infer<typeof ClusterSnapshotCopyStatusSchema>

export const ClusterNodeSchema = z
  .object({
    NodeRole: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Whether the node is a leader node or a compute node.' }),
      )
      .exactOptional(),
    PrivateIPAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private IP address of a node within a cluster.' }),
      )
      .exactOptional(),
    PublicIPAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public IP address of a node within a cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The identifier of a node in a cluster.' })

export type ClusterNode = z.infer<typeof ClusterNodeSchema>

export const ClusterNodesListSchema = z.array(ClusterNodeSchema)

export type ClusterNodesList = z.infer<typeof ClusterNodesListSchema>

export const ElasticIpStatusSchema = z
  .object({
    ElasticIp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The elastic IP (EIP) address for the cluster.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the elastic IP (EIP) address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of the elastic IP (EIP) address.' })

export type ElasticIpStatus = z.infer<typeof ElasticIpStatusSchema>

export const ClusterIamRoleSchema = z
  .object({
    IamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role, for example, <code>arn:aws:iam::123456789012:role/RedshiftCopyUnload</code>. ',
          }),
      )
      .exactOptional(),
    ApplyStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that describes the status of the IAM role's association with an Amazon Redshift cluster.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The role is available for use by the cluster.</p> </li> <li> <p> <code>adding</code>: The role is in the process of being associated with the cluster.</p> </li> <li> <p> <code>removing</code>: The role is in the process of being disassociated with the cluster.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) role that can be used by the associated Amazon Redshift cluster to access other Amazon Web Services services.',
  })

export type ClusterIamRole = z.infer<typeof ClusterIamRoleSchema>

export const ClusterIamRoleListSchema = z.array(z.intersection(ClusterIamRoleSchema, z.any()))

export type ClusterIamRoleList = z.infer<typeof ClusterIamRoleListSchema>

export const PendingActionsListSchema = z.array(StringSchema)

export type PendingActionsList = z.infer<typeof PendingActionsListSchema>

export const DeferredMaintenanceWindowSchema = z
  .object({
    DeferMaintenanceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the maintenance window.' }),
      )
      .exactOptional(),
    DeferMaintenanceStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              ' A timestamp for the beginning of the time period when we defer maintenance.',
          }),
      )
      .exactOptional(),
    DeferMaintenanceEndTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: ' A timestamp for the end of the time period when we defer maintenance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a deferred maintenance window' })

export type DeferredMaintenanceWindow = z.infer<typeof DeferredMaintenanceWindowSchema>

export const DeferredMaintenanceWindowsListSchema = z.array(
  z.intersection(DeferredMaintenanceWindowSchema, z.any()),
)

export type DeferredMaintenanceWindowsList = z.infer<typeof DeferredMaintenanceWindowsListSchema>

export const ScheduleStateSchema = z.enum(['MODIFYING', 'ACTIVE', 'FAILED'])

export type ScheduleState = z.infer<typeof ScheduleStateSchema>

export const ResizeInfoSchema = z
  .object({
    ResizeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Returns the value <code>ClassicResize</code>.' }),
      )
      .exactOptional(),
    AllowCancelResize: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A boolean value indicating if the resize operation can be cancelled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resize operation.' })

export type ResizeInfo = z.infer<typeof ResizeInfoSchema>

export const AquaStatusSchema = z.enum(['enabled', 'disabled', 'applying'])

export type AquaStatus = z.infer<typeof AquaStatusSchema>

export const AquaConfigurationStatusSchema = z.enum(['enabled', 'disabled', 'auto'])

export type AquaConfigurationStatus = z.infer<typeof AquaConfigurationStatusSchema>

export const AquaConfigurationSchema = z
  .object({
    AquaStatus: z
      .intersection(
        AquaStatusSchema,
        z
          .any()
          .meta({
            description:
              'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          }),
      )
      .exactOptional(),
    AquaConfigurationStatus: z
      .intersection(
        AquaConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The operation that uses this structure is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
  })

export type AquaConfiguration = z.infer<typeof AquaConfigurationSchema>

export const ReservedNodeExchangeStatusTypeSchema = z.enum([
  'REQUESTED',
  'PENDING',
  'IN_PROGRESS',
  'RETRYING',
  'SUCCEEDED',
  'FAILED',
])

export type ReservedNodeExchangeStatusType = z.infer<typeof ReservedNodeExchangeStatusTypeSchema>

export const ReservedNodeExchangeStatusSchema = z
  .object({
    ReservedNodeExchangeRequestId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the reserved-node exchange request.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ReservedNodeExchangeStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
          }),
      )
      .exactOptional(),
    RequestTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'A date and time that indicate when the reserved-node exchange was requested.',
          }),
      )
      .exactOptional(),
    SourceReservedNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the source reserved node.' }),
      )
      .exactOptional(),
    SourceReservedNodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source reserved-node type, for example ds2.xlarge.' }),
      )
      .exactOptional(),
    SourceReservedNodeCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The source reserved-node count in the cluster.' }),
      )
      .exactOptional(),
    TargetReservedNodeOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the target reserved node offering.' }),
      )
      .exactOptional(),
    TargetReservedNodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The node type of the target reserved node, for example ra3.4xlarge.',
          }),
      )
      .exactOptional(),
    TargetReservedNodeCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The count of target reserved nodes in the cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Reserved-node status details, such as the source reserved-node identifier, the target reserved-node identifier, the node type, the node count, and other details.',
  })

export type ReservedNodeExchangeStatus = z.infer<typeof ReservedNodeExchangeStatusSchema>

export const ClusterSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the cluster.' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type for the nodes in the cluster.' }),
      )
      .exactOptional(),
    ClusterStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The current state of the cluster. Possible values are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>available, prep-for-resize</code> </p> </li> <li> <p> <code>available, resize-cleanup</code> </p> </li> <li> <p> <code>cancelling-resize</code> </p> </li> <li> <p> <code>creating</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>final-snapshot</code> </p> </li> <li> <p> <code>hardware-failure</code> </p> </li> <li> <p> <code>incompatible-hsm</code> </p> </li> <li> <p> <code>incompatible-network</code> </p> </li> <li> <p> <code>incompatible-parameters</code> </p> </li> <li> <p> <code>incompatible-restore</code> </p> </li> <li> <p> <code>modifying</code> </p> </li> <li> <p> <code>paused</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>renaming</code> </p> </li> <li> <p> <code>resizing</code> </p> </li> <li> <p> <code>rotating-keys</code> </p> </li> <li> <p> <code>storage-full</code> </p> </li> <li> <p> <code>updating-hsm</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ClusterAvailabilityStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The availability status of the cluster for queries. Possible values are the following:</p> <ul> <li> <p>Available - The cluster is available for queries. </p> </li> <li> <p>Unavailable - The cluster is not available for queries.</p> </li> <li> <p>Maintenance - The cluster is intermittently available for queries due to maintenance activities.</p> </li> <li> <p>Modifying - The cluster is intermittently available for queries due to changes that modify the cluster.</p> </li> <li> <p>Failed - The cluster failed and is not available for queries.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ModifyStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The status of a modify operation, if any, initiated for the cluster.',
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
              'The admin user name for the cluster. This name is used to connect to the database that is specified in the <b>DBName</b> parameter. ',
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
              'The name of the initial database that was created when the cluster was created. This same name is returned for the life of the cluster. If an initial database was not specified, a database named <code>dev</code>dev was created by default. ',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(EndpointSchema, z.any().meta({ description: 'The connection endpoint.' }))
      .exactOptional(),
    ClusterCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time that the cluster was created.' }),
      )
      .exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of days that automatic cluster snapshots are retained.',
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
          }),
      )
      .exactOptional(),
    ClusterSecurityGroups: z
      .intersection(
        ClusterSecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cluster security group that are associated with the cluster. Each security group is represented by an element that contains <code>ClusterSecurityGroup.Name</code> and <code>ClusterSecurityGroup.Status</code> subelements. </p> <p>Cluster security groups are used when the cluster is not created in an Amazon Virtual Private Cloud (VPC). Clusters that are created in a VPC use VPC security groups, which are listed by the <b>VpcSecurityGroups</b> parameter. </p>',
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
              'A list of Amazon Virtual Private Cloud (Amazon VPC) security groups that are associated with the cluster. This parameter is returned only if the cluster is in a VPC.',
          }),
      )
      .exactOptional(),
    ClusterParameterGroups: z
      .intersection(
        ClusterParameterGroupStatusListSchema,
        z
          .any()
          .meta({
            description:
              'The list of cluster parameter groups that are associated with this cluster. Each parameter group in the list is returned with its status.',
          }),
      )
      .exactOptional(),
    ClusterSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the subnet group that is associated with the cluster. This parameter is valid only when the cluster is in a VPC.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the VPC the cluster is in, if the cluster is in a VPC.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Availability Zone in which the cluster is located.',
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
              'The weekly time range, in Universal Coordinated Time (UTC), during which system maintenance can occur.',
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
              'A value that, if present, indicates that changes to the cluster are pending. Specific pending changes are identified by subelements.',
          }),
      )
      .exactOptional(),
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the Amazon Redshift engine that is running on the cluster.',
          }),
      )
      .exactOptional(),
    AllowVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that, if <code>true</code>, indicates that major version upgrades will be applied automatically to the cluster during the maintenance window. ',
          }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of compute nodes in the cluster.' }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that, if <code>true</code>, indicates that the cluster can be accessed from a public network.',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that, if <code>true</code>, indicates that data in the cluster is encrypted at rest.',
          }),
      )
      .exactOptional(),
    RestoreStatus: z
      .intersection(
        RestoreStatusSchema,
        z
          .any()
          .meta({
            description:
              'A value that describes the status of a cluster restore action. This parameter returns null if the cluster was not created by restoring a snapshot.',
          }),
      )
      .exactOptional(),
    DataTransferProgress: z
      .intersection(DataTransferProgressSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HsmStatus: z
      .intersection(
        HsmStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that reports whether the Amazon Redshift cluster has finished applying any hardware security module (HSM) settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
          }),
      )
      .exactOptional(),
    ClusterSnapshotCopyStatus: z
      .intersection(
        ClusterSnapshotCopyStatusSchema,
        z
          .any()
          .meta({
            description:
              'A value that returns the destination region and retention period that are configured for cross-region snapshot copy.',
          }),
      )
      .exactOptional(),
    ClusterPublicKey: z
      .intersection(StringSchema, z.any().meta({ description: 'The public key for the cluster.' }))
      .exactOptional(),
    ClusterNodes: z
      .intersection(
        ClusterNodesListSchema,
        z.any().meta({ description: 'The nodes in the cluster.' }),
      )
      .exactOptional(),
    ElasticIpStatus: z
      .intersection(
        ElasticIpStatusSchema,
        z.any().meta({ description: 'The status of the elastic IP (EIP) address.' }),
      )
      .exactOptional(),
    ClusterRevisionNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The specific revision number of the database in the cluster.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Key Management Service (KMS) key ID of the encryption key used to encrypt data in the cluster.',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    IamRoles: z
      .intersection(
        ClusterIamRoleListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.',
          }),
      )
      .exactOptional(),
    PendingActions: z
      .intersection(
        PendingActionsListSchema,
        z.any().meta({ description: 'Cluster operations that are waiting to be started.' }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the maintenance track for the cluster.' }),
      )
      .exactOptional(),
    ElasticResizeNumberOfNodeOptions: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The number of nodes that you can resize the cluster to with the elastic resize method. ',
          }),
      )
      .exactOptional(),
    DeferredMaintenanceWindows: z
      .intersection(
        DeferredMaintenanceWindowsListSchema,
        z
          .any()
          .meta({
            description: 'Describes a group of <code>DeferredMaintenanceWindow</code> objects.',
          }),
      )
      .exactOptional(),
    SnapshotScheduleIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the cluster snapshot schedule.' }),
      )
      .exactOptional(),
    SnapshotScheduleState: z
      .intersection(
        ScheduleStateSchema,
        z.any().meta({ description: 'The current state of the cluster snapshot schedule.' }),
      )
      .exactOptional(),
    ExpectedNextSnapshotScheduleTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the next snapshot is expected to be taken for clusters with a valid snapshot schedule and backups enabled. ',
          }),
      )
      .exactOptional(),
    ExpectedNextSnapshotScheduleTimeStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The status of next expected snapshot for clusters having a valid snapshot schedule and backups enabled. Possible values are the following:</p> <ul> <li> <p>OnTrack - The next snapshot is expected to be taken on time. </p> </li> <li> <p>Pending - The next snapshot is pending to be taken. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextMaintenanceWindowStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({ description: 'The date and time in UTC when system maintenance can begin.' }),
      )
      .exactOptional(),
    ResizeInfo: z
      .intersection(
        ResizeInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Returns the following:</p> <ul> <li> <p>AllowCancelResize: a boolean value indicating if the resize operation can be cancelled.</p> </li> <li> <p>ResizeType: Returns ClassicResize</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AvailabilityZoneRelocationStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Describes the status of the Availability Zone relocation operation.',
          }),
      )
      .exactOptional(),
    ClusterNamespaceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The namespace Amazon Resource Name (ARN) of the cluster.' }),
      )
      .exactOptional(),
    TotalStorageCapacityInMegaBytes: z
      .intersection(
        LongOptionalSchema,
        z.any().meta({ description: 'The total storage capacity of the cluster in megabytes. ' }),
      )
      .exactOptional(),
    AquaConfiguration: z
      .intersection(
        AquaConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          }),
      )
      .exactOptional(),
    DefaultIamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role set as default for the cluster.',
          }),
      )
      .exactOptional(),
    ReservedNodeExchangeStatus: z
      .intersection(
        ReservedNodeExchangeStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const CreateClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type CreateClusterResult = z.infer<typeof CreateClusterResultSchema>

export const ClusterAlreadyExistsFaultSchema = z.any()

export type ClusterAlreadyExistsFault = z.infer<typeof ClusterAlreadyExistsFaultSchema>

export const InsufficientClusterCapacityFaultSchema = z.any()

export type InsufficientClusterCapacityFault = z.infer<
  typeof InsufficientClusterCapacityFaultSchema
>

export const ClusterParameterGroupNotFoundFaultSchema = z.any()

export type ClusterParameterGroupNotFoundFault = z.infer<
  typeof ClusterParameterGroupNotFoundFaultSchema
>

export const ClusterQuotaExceededFaultSchema = z.any()

export type ClusterQuotaExceededFault = z.infer<typeof ClusterQuotaExceededFaultSchema>

export const NumberOfNodesQuotaExceededFaultSchema = z.any()

export type NumberOfNodesQuotaExceededFault = z.infer<typeof NumberOfNodesQuotaExceededFaultSchema>

export const NumberOfNodesPerClusterLimitExceededFaultSchema = z.any()

export type NumberOfNodesPerClusterLimitExceededFault = z.infer<
  typeof NumberOfNodesPerClusterLimitExceededFaultSchema
>

export const ClusterSubnetGroupNotFoundFaultSchema = z.any()

export type ClusterSubnetGroupNotFoundFault = z.infer<typeof ClusterSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = z.any()

export type InvalidVPCNetworkStateFault = z.infer<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidClusterSubnetGroupStateFaultSchema = z.any()

export type InvalidClusterSubnetGroupStateFault = z.infer<
  typeof InvalidClusterSubnetGroupStateFaultSchema
>

export const InvalidSubnetSchema = z.any()

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const UnauthorizedOperationSchema = z.any()

export type UnauthorizedOperation = z.infer<typeof UnauthorizedOperationSchema>

export const HsmClientCertificateNotFoundFaultSchema = z.any()

export type HsmClientCertificateNotFoundFault = z.infer<
  typeof HsmClientCertificateNotFoundFaultSchema
>

export const HsmConfigurationNotFoundFaultSchema = z.any()

export type HsmConfigurationNotFoundFault = z.infer<typeof HsmConfigurationNotFoundFaultSchema>

export const InvalidElasticIpFaultSchema = z.any()

export type InvalidElasticIpFault = z.infer<typeof InvalidElasticIpFaultSchema>

export const TagLimitExceededFaultSchema = z.any()

export type TagLimitExceededFault = z.infer<typeof TagLimitExceededFaultSchema>

export const InvalidTagFaultSchema = z.any()

export type InvalidTagFault = z.infer<typeof InvalidTagFaultSchema>

export const InvalidClusterTrackFaultSchema = z.any()

export type InvalidClusterTrackFault = z.infer<typeof InvalidClusterTrackFaultSchema>

export const SnapshotScheduleNotFoundFaultSchema = z.any()

export type SnapshotScheduleNotFoundFault = z.infer<typeof SnapshotScheduleNotFoundFaultSchema>

export const ClusterParameterGroupSchema = z
  .object({
    ParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cluster parameter group.' }),
      )
      .exactOptional(),
    ParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cluster parameter group family that this cluster parameter group is compatible with.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the parameter group.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a parameter group.' })

export type ClusterParameterGroup = z.infer<typeof ClusterParameterGroupSchema>

export const CreateClusterParameterGroupResultSchema = z.object({
  ClusterParameterGroup: ClusterParameterGroupSchema.exactOptional(),
})

export type CreateClusterParameterGroupResult = z.infer<
  typeof CreateClusterParameterGroupResultSchema
>

export const ClusterParameterGroupQuotaExceededFaultSchema = z.any()

export type ClusterParameterGroupQuotaExceededFault = z.infer<
  typeof ClusterParameterGroupQuotaExceededFaultSchema
>

export const ClusterParameterGroupAlreadyExistsFaultSchema = z.any()

export type ClusterParameterGroupAlreadyExistsFault = z.infer<
  typeof ClusterParameterGroupAlreadyExistsFaultSchema
>

export const CreateClusterSecurityGroupResultSchema = z.object({
  ClusterSecurityGroup: ClusterSecurityGroupSchema.exactOptional(),
})

export type CreateClusterSecurityGroupResult = z.infer<
  typeof CreateClusterSecurityGroupResultSchema
>

export const ClusterSecurityGroupAlreadyExistsFaultSchema = z.any()

export type ClusterSecurityGroupAlreadyExistsFault = z.infer<
  typeof ClusterSecurityGroupAlreadyExistsFaultSchema
>

export const ClusterSecurityGroupQuotaExceededFaultSchema = z.any()

export type ClusterSecurityGroupQuotaExceededFault = z.infer<
  typeof ClusterSecurityGroupQuotaExceededFaultSchema
>

export const CreateClusterSnapshotResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type CreateClusterSnapshotResult = z.infer<typeof CreateClusterSnapshotResultSchema>

export const SupportedPlatformSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ description: 'A list of supported platforms for orderable clusters.' })

export type SupportedPlatform = z.infer<typeof SupportedPlatformSchema>

export const SupportedPlatformsListSchema = z.array(
  z.intersection(SupportedPlatformSchema, z.any()),
)

export type SupportedPlatformsList = z.infer<typeof SupportedPlatformsListSchema>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the availability zone.' }),
      )
      .exactOptional(),
    SupportedPlatforms: z
      .intersection(SupportedPlatformsListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an availability zone.' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the subnet.' }))
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(AvailabilityZoneSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SubnetStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the subnet.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a subnet.' })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(z.intersection(SubnetSchema, z.any()))

export type SubnetList = z.infer<typeof SubnetListSchema>

export const ClusterSubnetGroupSchema = z
  .object({
    ClusterSubnetGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cluster subnet group.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cluster subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The VPC ID of the cluster subnet group.' }),
      )
      .exactOptional(),
    SubnetGroupStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the cluster subnet group. Possible values are <code>Complete</code>, <code>Incomplete</code> and <code>Invalid</code>. ',
          }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z.any().meta({ description: 'A list of the VPC <a>Subnet</a> elements. ' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a subnet group.' })

export type ClusterSubnetGroup = z.infer<typeof ClusterSubnetGroupSchema>

export const CreateClusterSubnetGroupResultSchema = z.object({
  ClusterSubnetGroup: ClusterSubnetGroupSchema.exactOptional(),
})

export type CreateClusterSubnetGroupResult = z.infer<typeof CreateClusterSubnetGroupResultSchema>

export const ClusterSubnetGroupAlreadyExistsFaultSchema = z.any()

export type ClusterSubnetGroupAlreadyExistsFault = z.infer<
  typeof ClusterSubnetGroupAlreadyExistsFaultSchema
>

export const ClusterSubnetGroupQuotaExceededFaultSchema = z.any()

export type ClusterSubnetGroupQuotaExceededFault = z.infer<
  typeof ClusterSubnetGroupQuotaExceededFaultSchema
>

export const ClusterSubnetQuotaExceededFaultSchema = z.any()

export type ClusterSubnetQuotaExceededFault = z.infer<typeof ClusterSubnetQuotaExceededFaultSchema>

export const EndpointAccessSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The cluster identifier of the cluster associated with the endpoint.',
          }),
      )
      .exactOptional(),
    ResourceOwner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID of the owner of the cluster.' }),
      )
      .exactOptional(),
    SubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The subnet group name where Amazon Redshift chooses to deploy the endpoint.',
          }),
      )
      .exactOptional(),
    EndpointStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the endpoint.' }))
      .exactOptional(),
    EndpointName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the endpoint.' }))
      .exactOptional(),
    EndpointCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time (UTC) that the endpoint was created.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port number on which the cluster accepts incoming connections.',
          }),
      )
      .exactOptional(),
    Address: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS address of the endpoint.' }))
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z.any().meta({ description: 'The security groups associated with the endpoint.' }),
      )
      .exactOptional(),
    VpcEndpoint: VpcEndpointSchema.exactOptional(),
  })
  .meta({ description: 'Describes a Redshift-managed VPC endpoint.' })

export type EndpointAccess = z.infer<typeof EndpointAccessSchema>

export const AccessToClusterDeniedFaultSchema = z.any()

export type AccessToClusterDeniedFault = z.infer<typeof AccessToClusterDeniedFaultSchema>

export const EndpointsPerClusterLimitExceededFaultSchema = z.any()

export type EndpointsPerClusterLimitExceededFault = z.infer<
  typeof EndpointsPerClusterLimitExceededFaultSchema
>

export const EndpointsPerAuthorizationLimitExceededFaultSchema = z.any()

export type EndpointsPerAuthorizationLimitExceededFault = z.infer<
  typeof EndpointsPerAuthorizationLimitExceededFaultSchema
>

export const EndpointAlreadyExistsFaultSchema = z.any()

export type EndpointAlreadyExistsFault = z.infer<typeof EndpointAlreadyExistsFaultSchema>

export const SourceIdsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SourceIdsList = z.infer<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = z.array(z.intersection(StringSchema, z.any()))

export type EventCategoriesList = z.infer<typeof EventCategoriesListSchema>

export const EventSubscriptionSchema = z
  .object({
    CustomerAwsId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account associated with the Amazon Redshift event notification subscription.',
          }),
      )
      .exactOptional(),
    CustSubscriptionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon Redshift event notification subscription.',
          }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon SNS topic used by the event notification subscription.',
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
              '<p>The status of the Amazon Redshift event notification subscription.</p> <p>Constraints:</p> <ul> <li> <p>Can be one of the following: active | no-permission | topic-not-exist</p> </li> <li> <p>The status "no-permission" indicates that Amazon Redshift no longer has permission to post to the Amazon SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SubscriptionCreationTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the Amazon Redshift event notification subscription was created.',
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
              'The source type of the events returned by the Amazon Redshift event notification, such as cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, or scheduled-action. ',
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
              'A list of the sources that publish events to the Amazon Redshift event notification subscription.',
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
              '<p>The list of Amazon Redshift event categories specified in the event notification subscription.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The event severity specified in the Amazon Redshift event notification subscription.</p> <p>Values: ERROR, INFO</p>',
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
              'A boolean value indicating whether the subscription is enabled; <code>true</code> indicates that the subscription is enabled.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the event subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes event subscriptions.' })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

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

export const SubscriptionEventIdNotFoundFaultSchema = z.any()

export type SubscriptionEventIdNotFoundFault = z.infer<
  typeof SubscriptionEventIdNotFoundFaultSchema
>

export const SubscriptionCategoryNotFoundFaultSchema = z.any()

export type SubscriptionCategoryNotFoundFault = z.infer<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const SubscriptionSeverityNotFoundFaultSchema = z.any()

export type SubscriptionSeverityNotFoundFault = z.infer<
  typeof SubscriptionSeverityNotFoundFaultSchema
>

export const SourceNotFoundFaultSchema = z.any()

export type SourceNotFoundFault = z.infer<typeof SourceNotFoundFaultSchema>

export const HsmClientCertificateSchema = z
  .object({
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the HSM client certificate.' }),
      )
      .exactOptional(),
    HsmClientCertificatePublicKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The public key that the Amazon Redshift cluster will use to connect to the HSM. You must register the public key in the HSM.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the HSM client certificate.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about an HSM client certificate. The certificate is stored in a secure Hardware Storage Module (HSM), and used by the Amazon Redshift cluster to encrypt data files.',
  })

export type HsmClientCertificate = z.infer<typeof HsmClientCertificateSchema>

export const CreateHsmClientCertificateResultSchema = z.object({
  HsmClientCertificate: HsmClientCertificateSchema.exactOptional(),
})

export type CreateHsmClientCertificateResult = z.infer<
  typeof CreateHsmClientCertificateResultSchema
>

export const HsmClientCertificateAlreadyExistsFaultSchema = z.any()

export type HsmClientCertificateAlreadyExistsFault = z.infer<
  typeof HsmClientCertificateAlreadyExistsFaultSchema
>

export const HsmClientCertificateQuotaExceededFaultSchema = z.any()

export type HsmClientCertificateQuotaExceededFault = z.infer<
  typeof HsmClientCertificateQuotaExceededFaultSchema
>

export const HsmConfigurationSchema = z
  .object({
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Amazon Redshift HSM configuration.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A text description of the HSM configuration.' }),
      )
      .exactOptional(),
    HsmIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address that the Amazon Redshift cluster must use to access the HSM.',
          }),
      )
      .exactOptional(),
    HsmPartitionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the HSM configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about an HSM configuration, which is an object that describes to Amazon Redshift clusters the information they require to connect to an HSM where they can store database encryption keys.',
  })

export type HsmConfiguration = z.infer<typeof HsmConfigurationSchema>

export const CreateHsmConfigurationResultSchema = z.object({
  HsmConfiguration: HsmConfigurationSchema.exactOptional(),
})

export type CreateHsmConfigurationResult = z.infer<typeof CreateHsmConfigurationResultSchema>

export const HsmConfigurationAlreadyExistsFaultSchema = z.any()

export type HsmConfigurationAlreadyExistsFault = z.infer<
  typeof HsmConfigurationAlreadyExistsFaultSchema
>

export const HsmConfigurationQuotaExceededFaultSchema = z.any()

export type HsmConfigurationQuotaExceededFault = z.infer<
  typeof HsmConfigurationQuotaExceededFaultSchema
>

export const ResizeClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the cluster to resize.' }),
    ),
    ClusterType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new cluster type for the specified cluster.' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
          }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
          }),
      )
      .exactOptional(),
    Classic: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
          }),
      )
      .exactOptional(),
    ReservedNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the reserved node.' }),
      )
      .exactOptional(),
    TargetReservedNodeOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the target reserved node offering.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
  })

export type ResizeClusterMessage = z.infer<typeof ResizeClusterMessageSchema>

export const PauseClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the cluster to be paused.' }),
    ),
  })
  .meta({
    description:
      'Describes a pause cluster operation. For example, a scheduled action to run the <code>PauseCluster</code> API operation. ',
  })

export type PauseClusterMessage = z.infer<typeof PauseClusterMessageSchema>

export const ResumeClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the cluster to be resumed.' }),
    ),
  })
  .meta({
    description:
      'Describes a resume cluster operation. For example, a scheduled action to run the <code>ResumeCluster</code> API operation. ',
  })

export type ResumeClusterMessage = z.infer<typeof ResumeClusterMessageSchema>

export const ScheduledActionTypeSchema = z
  .object({
    ResizeCluster: z
      .intersection(
        ResizeClusterMessageSchema,
        z
          .any()
          .meta({
            description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
          }),
      )
      .exactOptional(),
    PauseCluster: z
      .intersection(
        PauseClusterMessageSchema,
        z
          .any()
          .meta({ description: 'An action that runs a <code>PauseCluster</code> API operation. ' }),
      )
      .exactOptional(),
    ResumeCluster: z
      .intersection(
        ResumeClusterMessageSchema,
        z
          .any()
          .meta({
            description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
  })

export type ScheduledActionType = z.infer<typeof ScheduledActionTypeSchema>

export const ScheduledActionStateSchema = z.enum(['ACTIVE', 'DISABLED'])

export type ScheduledActionState = z.infer<typeof ScheduledActionStateSchema>

export const ScheduledActionTimeListSchema = z.array(z.intersection(TStampSchema, z.any()))

export type ScheduledActionTimeList = z.infer<typeof ScheduledActionTimeListSchema>

export const ScheduledActionSchema = z
  .object({
    ScheduledActionName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the scheduled action. ' }),
      )
      .exactOptional(),
    TargetAction: z
      .intersection(
        ScheduledActionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON format string of the Amazon Redshift API operation with input parameters. </p> <p>"<code>{\\"ResizeCluster\\":{\\"NodeType\\":\\"ds2.8xlarge\\",\\"ClusterIdentifier\\":\\"my-test-cluster\\",\\"NumberOfNodes\\":3}}</code>". </p>',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schedule for a one-time (at format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour.</p> <p>Format of at expressions is "<code>at(yyyy-mm-ddThh:mm:ss)</code>". For example, "<code>at(2016-03-04T17:27:00)</code>".</p> <p>Format of cron expressions is "<code>cron(Minutes Hours Day-of-month Month Day-of-week Year)</code>". For example, "<code>cron(0 10 ? * MON *)</code>". For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IamRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
          }),
      )
      .exactOptional(),
    ScheduledActionDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the scheduled action. ' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ScheduledActionStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the scheduled action. For example, <code>DISABLED</code>. ',
          }),
      )
      .exactOptional(),
    NextInvocations: z
      .intersection(
        ScheduledActionTimeListSchema,
        z.any().meta({ description: 'List of times when the scheduled action will run. ' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger. ',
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
              'The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a scheduled action. You can use a scheduled action to trigger some Amazon Redshift API operations on a schedule. For information about which API operations can be scheduled, see <a>ScheduledActionType</a>. ',
  })

export type ScheduledAction = z.infer<typeof ScheduledActionSchema>

export const ScheduledActionAlreadyExistsFaultSchema = z.any()

export type ScheduledActionAlreadyExistsFault = z.infer<
  typeof ScheduledActionAlreadyExistsFaultSchema
>

export const ScheduledActionQuotaExceededFaultSchema = z.any()

export type ScheduledActionQuotaExceededFault = z.infer<
  typeof ScheduledActionQuotaExceededFaultSchema
>

export const ScheduledActionTypeUnsupportedFaultSchema = z.any()

export type ScheduledActionTypeUnsupportedFault = z.infer<
  typeof ScheduledActionTypeUnsupportedFaultSchema
>

export const InvalidScheduleFaultSchema = z.any()

export type InvalidScheduleFault = z.infer<typeof InvalidScheduleFaultSchema>

export const InvalidScheduledActionFaultSchema = z.any()

export type InvalidScheduledActionFault = z.infer<typeof InvalidScheduledActionFaultSchema>

export const SnapshotCopyGrantSchema = z
  .object({
    SnapshotCopyGrantName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the snapshot copy grant.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the encrypted symmetric key in Amazon Web Services KMS to which Amazon Redshift is granted permission.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The snapshot copy grant that grants Amazon Redshift permission to encrypt copied snapshots with the specified encrypted symmetric key from Amazon Web Services KMS in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
  })

export type SnapshotCopyGrant = z.infer<typeof SnapshotCopyGrantSchema>

export const CreateSnapshotCopyGrantResultSchema = z.object({
  SnapshotCopyGrant: SnapshotCopyGrantSchema.exactOptional(),
})

export type CreateSnapshotCopyGrantResult = z.infer<typeof CreateSnapshotCopyGrantResultSchema>

export const SnapshotCopyGrantAlreadyExistsFaultSchema = z.any()

export type SnapshotCopyGrantAlreadyExistsFault = z.infer<
  typeof SnapshotCopyGrantAlreadyExistsFaultSchema
>

export const SnapshotCopyGrantQuotaExceededFaultSchema = z.any()

export type SnapshotCopyGrantQuotaExceededFault = z.infer<
  typeof SnapshotCopyGrantQuotaExceededFaultSchema
>

export const ScheduleDefinitionListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ScheduleDefinitionList = z.infer<typeof ScheduleDefinitionListSchema>

export const ScheduledSnapshotTimeListSchema = z.array(z.intersection(TStampSchema, z.any()))

export type ScheduledSnapshotTimeList = z.infer<typeof ScheduledSnapshotTimeListSchema>

export const ClusterAssociatedToScheduleSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ScheduleAssociationState: z
      .intersection(ScheduleStateSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ClusterAssociatedToSchedule = z.infer<typeof ClusterAssociatedToScheduleSchema>

export const AssociatedClusterListSchema = z.array(
  z.intersection(ClusterAssociatedToScheduleSchema, z.any()),
)

export type AssociatedClusterList = z.infer<typeof AssociatedClusterListSchema>

export const SnapshotScheduleSchema = z
  .object({
    ScheduleDefinitions: z
      .intersection(
        ScheduleDefinitionListSchema,
        z.any().meta({ description: 'A list of ScheduleDefinitions.' }),
      )
      .exactOptional(),
    ScheduleIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the schedule.' }),
      )
      .exactOptional(),
    ScheduleDescription: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the schedule.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'An optional set of tags describing the schedule.' }),
      )
      .exactOptional(),
    NextInvocations: z
      .intersection(ScheduledSnapshotTimeListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    AssociatedClusterCount: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The number of clusters associated with the schedule.' }),
      )
      .exactOptional(),
    AssociatedClusters: z
      .intersection(
        AssociatedClusterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of clusters associated with the schedule. A maximum of 100 clusters is returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a snapshot schedule. You can set a regular interval for creating snapshots of a cluster. You can also schedule snapshots for specific dates. ',
  })

export type SnapshotSchedule = z.infer<typeof SnapshotScheduleSchema>

export const SnapshotScheduleAlreadyExistsFaultSchema = z.any()

export type SnapshotScheduleAlreadyExistsFault = z.infer<
  typeof SnapshotScheduleAlreadyExistsFaultSchema
>

export const SnapshotScheduleQuotaExceededFaultSchema = z.any()

export type SnapshotScheduleQuotaExceededFault = z.infer<
  typeof SnapshotScheduleQuotaExceededFaultSchema
>

export const ScheduleDefinitionTypeUnsupportedFaultSchema = z.any()

export type ScheduleDefinitionTypeUnsupportedFault = z.infer<
  typeof ScheduleDefinitionTypeUnsupportedFaultSchema
>

export const ResourceNotFoundFaultSchema = z.any()

export type ResourceNotFoundFault = z.infer<typeof ResourceNotFoundFaultSchema>

export const UsageLimitFeatureTypeSchema = z.enum([
  'spectrum',
  'concurrency-scaling',
  'cross-region-datasharing',
])

export type UsageLimitFeatureType = z.infer<typeof UsageLimitFeatureTypeSchema>

export const UsageLimitLimitTypeSchema = z.enum(['time', 'data-scanned'])

export type UsageLimitLimitType = z.infer<typeof UsageLimitLimitTypeSchema>

export const UsageLimitPeriodSchema = z.enum(['daily', 'weekly', 'monthly'])

export type UsageLimitPeriod = z.infer<typeof UsageLimitPeriodSchema>

export const UsageLimitBreachActionSchema = z.enum(['log', 'emit-metric', 'disable'])

export type UsageLimitBreachAction = z.infer<typeof UsageLimitBreachActionSchema>

export const UsageLimitSchema = z
  .object({
    UsageLimitId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the usage limit.' }),
      )
      .exactOptional(),
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the cluster with a usage limit.' }),
      )
      .exactOptional(),
    FeatureType: z
      .intersection(
        UsageLimitFeatureTypeSchema,
        z.any().meta({ description: 'The Amazon Redshift feature to which the limit applies.' }),
      )
      .exactOptional(),
    LimitType: z
      .intersection(
        UsageLimitLimitTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of limit. Depending on the feature type, this can be based on a time duration or data size.',
          }),
      )
      .exactOptional(),
    Amount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB).',
          }),
      )
      .exactOptional(),
    Period: z
      .intersection(
        UsageLimitPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
          }),
      )
      .exactOptional(),
    BreachAction: z
      .intersection(
        UsageLimitBreachActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action that Amazon Redshift takes when the limit is reached. Possible values are: </p> <ul> <li> <p> <b>log</b> - To log an event in a system table. The default is log.</p> </li> <li> <p> <b>emit-metric</b> - To emit CloudWatch metrics.</p> </li> <li> <p> <b>disable</b> - To disable the feature until the next usage period begins.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a usage limit object for a cluster. ' })

export type UsageLimit = z.infer<typeof UsageLimitSchema>

export const UsageLimitAlreadyExistsFaultSchema = z.any()

export type UsageLimitAlreadyExistsFault = z.infer<typeof UsageLimitAlreadyExistsFaultSchema>

export const InvalidUsageLimitFaultSchema = z.any()

export type InvalidUsageLimitFault = z.infer<typeof InvalidUsageLimitFaultSchema>

export const DeleteAuthenticationProfileResultSchema = z.object({
  AuthenticationProfileName: z
    .intersection(
      AuthenticationProfileNameStringSchema,
      z.any().meta({ description: 'The name of the authentication profile that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteAuthenticationProfileResult = z.infer<
  typeof DeleteAuthenticationProfileResultSchema
>

export const AuthenticationProfileNotFoundFaultSchema = z.any()

export type AuthenticationProfileNotFoundFault = z.infer<
  typeof AuthenticationProfileNotFoundFaultSchema
>

export const DeleteClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type DeleteClusterResult = z.infer<typeof DeleteClusterResultSchema>

export const InvalidClusterParameterGroupStateFaultSchema = z.any()

export type InvalidClusterParameterGroupStateFault = z.infer<
  typeof InvalidClusterParameterGroupStateFaultSchema
>

export const DeleteClusterSnapshotResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type DeleteClusterSnapshotResult = z.infer<typeof DeleteClusterSnapshotResultSchema>

export const InvalidClusterSubnetStateFaultSchema = z.any()

export type InvalidClusterSubnetStateFault = z.infer<typeof InvalidClusterSubnetStateFaultSchema>

export const InvalidEndpointStateFaultSchema = z.any()

export type InvalidEndpointStateFault = z.infer<typeof InvalidEndpointStateFaultSchema>

export const EndpointNotFoundFaultSchema = z.any()

export type EndpointNotFoundFault = z.infer<typeof EndpointNotFoundFaultSchema>

export const SubscriptionNotFoundFaultSchema = z.any()

export type SubscriptionNotFoundFault = z.infer<typeof SubscriptionNotFoundFaultSchema>

export const InvalidSubscriptionStateFaultSchema = z.any()

export type InvalidSubscriptionStateFault = z.infer<typeof InvalidSubscriptionStateFaultSchema>

export const InvalidHsmClientCertificateStateFaultSchema = z.any()

export type InvalidHsmClientCertificateStateFault = z.infer<
  typeof InvalidHsmClientCertificateStateFaultSchema
>

export const InvalidHsmConfigurationStateFaultSchema = z.any()

export type InvalidHsmConfigurationStateFault = z.infer<
  typeof InvalidHsmConfigurationStateFaultSchema
>

export const ScheduledActionNotFoundFaultSchema = z.any()

export type ScheduledActionNotFoundFault = z.infer<typeof ScheduledActionNotFoundFaultSchema>

export const InvalidSnapshotCopyGrantStateFaultSchema = z.any()

export type InvalidSnapshotCopyGrantStateFault = z.infer<
  typeof InvalidSnapshotCopyGrantStateFaultSchema
>

export const SnapshotCopyGrantNotFoundFaultSchema = z.any()

export type SnapshotCopyGrantNotFoundFault = z.infer<typeof SnapshotCopyGrantNotFoundFaultSchema>

export const InvalidClusterSnapshotScheduleStateFaultSchema = z.any()

export type InvalidClusterSnapshotScheduleStateFault = z.infer<
  typeof InvalidClusterSnapshotScheduleStateFaultSchema
>

export const UsageLimitNotFoundFaultSchema = z.any()

export type UsageLimitNotFoundFault = z.infer<typeof UsageLimitNotFoundFaultSchema>

export const AttributeValueTargetSchema = z
  .object({
    AttributeValue: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the attribute.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an attribute value.' })

export type AttributeValueTarget = z.infer<typeof AttributeValueTargetSchema>

export const AttributeValueListSchema = z.array(z.intersection(AttributeValueTargetSchema, z.any()))

export type AttributeValueList = z.infer<typeof AttributeValueListSchema>

export const AccountAttributeSchema = z
  .object({
    AttributeName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the attribute.' }))
      .exactOptional(),
    AttributeValues: z
      .intersection(
        AttributeValueListSchema,
        z.any().meta({ description: 'A list of attribute values.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A name value pair that describes an aspect of an account. ' })

export type AccountAttribute = z.infer<typeof AccountAttributeSchema>

export const AttributeListSchema = z.array(z.intersection(AccountAttributeSchema, z.any()))

export type AttributeList = z.infer<typeof AttributeListSchema>

export const AccountAttributeListSchema = z.object({
  AccountAttributes: z
    .intersection(
      AttributeListSchema,
      z.any().meta({ description: 'A list of attributes assigned to an account.' }),
    )
    .exactOptional(),
})

export type AccountAttributeList = z.infer<typeof AccountAttributeListSchema>

export const AuthenticationProfileSchema = z
  .object({
    AuthenticationProfileName: z
      .intersection(
        AuthenticationProfileNameStringSchema,
        z.any().meta({ description: 'The name of the authentication profile.' }),
      )
      .exactOptional(),
    AuthenticationProfileContent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an authentication profile.' })

export type AuthenticationProfile = z.infer<typeof AuthenticationProfileSchema>

export const AuthenticationProfileListSchema = z.array(AuthenticationProfileSchema)

export type AuthenticationProfileList = z.infer<typeof AuthenticationProfileListSchema>

export const DescribeAuthenticationProfilesResultSchema = z.object({
  AuthenticationProfiles: z
    .intersection(
      AuthenticationProfileListSchema,
      z.any().meta({ description: 'The list of authentication profiles.' }),
    )
    .exactOptional(),
})

export type DescribeAuthenticationProfilesResult = z.infer<
  typeof DescribeAuthenticationProfilesResultSchema
>

export const RevisionTargetSchema = z
  .object({
    DatabaseRevision: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that identifies the version to update the cluster to. You can use this value in <a>ModifyClusterDbRevision</a>.',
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
              'A string that describes the changes and features that will be applied to the cluster when it is updated to the corresponding <a>ClusterDbRevision</a>.',
          }),
      )
      .exactOptional(),
    DatabaseRevisionReleaseDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date on which the database revision was released.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a <code>RevisionTarget</code>.' })

export type RevisionTarget = z.infer<typeof RevisionTargetSchema>

export const RevisionTargetsListSchema = z.array(z.intersection(RevisionTargetSchema, z.any()))

export type RevisionTargetsList = z.infer<typeof RevisionTargetsListSchema>

export const ClusterDbRevisionSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the cluster.' }),
      )
      .exactOptional(),
    CurrentDatabaseRevision: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A string representing the current cluster version.' }),
      )
      .exactOptional(),
    DatabaseRevisionReleaseDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date on which the database revision was released.' }),
      )
      .exactOptional(),
    RevisionTargets: z
      .intersection(
        RevisionTargetsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>RevisionTarget</code> objects, where each object describes the database revision that a cluster can be updated to.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a <code>ClusterDbRevision</code>.' })

export type ClusterDbRevision = z.infer<typeof ClusterDbRevisionSchema>

export const ClusterDbRevisionsListSchema = z.array(
  z.intersection(ClusterDbRevisionSchema, z.any()),
)

export type ClusterDbRevisionsList = z.infer<typeof ClusterDbRevisionsListSchema>

export const ClusterDbRevisionsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A string representing the starting point for the next set of revisions. If a value is returned in a response, you can retrieve the next set of revisions by providing the value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all revisions have already been returned.',
        }),
    )
    .exactOptional(),
  ClusterDbRevisions: z
    .intersection(
      ClusterDbRevisionsListSchema,
      z.any().meta({ description: 'A list of revisions.' }),
    )
    .exactOptional(),
})

export type ClusterDbRevisionsMessage = z.infer<typeof ClusterDbRevisionsMessageSchema>

export const ParameterGroupListSchema = z.array(
  z.intersection(ClusterParameterGroupSchema, z.any()),
)

export type ParameterGroupList = z.infer<typeof ParameterGroupListSchema>

export const ClusterParameterGroupsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ParameterGroups: z
      .intersection(
        ParameterGroupListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <a>ClusterParameterGroup</a> instances. Each instance describes one cluster parameter group. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output from the <a>DescribeClusterParameterGroups</a> action. ',
  })

export type ClusterParameterGroupsMessage = z.infer<typeof ClusterParameterGroupsMessageSchema>

export const ParameterApplyTypeSchema = z.enum(['static', 'dynamic'])

export type ParameterApplyType = z.infer<typeof ParameterApplyTypeSchema>

export const ParameterSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the parameter.' }))
      .exactOptional(),
    Source: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The source of the parameter value, such as "engine-default" or "user".',
          }),
      )
      .exactOptional(),
    DataType: z
      .intersection(StringSchema, z.any().meta({ description: 'The data type of the parameter.' }))
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The valid range of values for the parameter.' }),
      )
      .exactOptional(),
    ApplyType: z
      .intersection(
        ParameterApplyTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
          }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
  })
  .meta({ description: 'Describes a parameter in a cluster parameter group.' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersListSchema = z.array(z.intersection(ParameterSchema, z.any()))

export type ParametersList = z.infer<typeof ParametersListSchema>

export const ClusterParameterGroupDetailsSchema = z
  .object({
    Parameters: z
      .intersection(
        ParametersListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <a>Parameter</a> instances. Each instance lists the parameters of one cluster parameter group. ',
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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output from the <a>DescribeClusterParameters</a> action. ' })

export type ClusterParameterGroupDetails = z.infer<typeof ClusterParameterGroupDetailsSchema>

export const ClusterSecurityGroupsSchema = z.array(
  z.intersection(ClusterSecurityGroupSchema, z.any()),
)

export type ClusterSecurityGroups = z.infer<typeof ClusterSecurityGroupsSchema>

export const ClusterSecurityGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ClusterSecurityGroups: z
      .intersection(
        ClusterSecurityGroupsSchema,
        z.any().meta({ description: 'A list of <a>ClusterSecurityGroup</a> instances. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ClusterSecurityGroupMessage = z.infer<typeof ClusterSecurityGroupMessageSchema>

export const SnapshotListSchema = z.array(z.intersection(SnapshotSchema, z.any()))

export type SnapshotList = z.infer<typeof SnapshotListSchema>

export const SnapshotMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    Snapshots: z
      .intersection(
        SnapshotListSchema,
        z.any().meta({ description: 'A list of <a>Snapshot</a> instances. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output from the <a>DescribeClusterSnapshots</a> action. ' })

export type SnapshotMessage = z.infer<typeof SnapshotMessageSchema>

export const SnapshotAttributeToSortBySchema = z.enum(['SOURCE_TYPE', 'TOTAL_SIZE', 'CREATE_TIME'])

export type SnapshotAttributeToSortBy = z.infer<typeof SnapshotAttributeToSortBySchema>

export const SortByOrderSchema = z.enum(['ASC', 'DESC'])

export type SortByOrder = z.infer<typeof SortByOrderSchema>

export const SnapshotSortingEntitySchema = z
  .object({
    Attribute: z.intersection(
      SnapshotAttributeToSortBySchema,
      z.any().meta({ description: 'The category for sorting the snapshots.' }),
    ),
    SortOrder: z
      .intersection(
        SortByOrderSchema,
        z.any().meta({ description: 'The order for listing the attributes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a sorting entity' })

export type SnapshotSortingEntity = z.infer<typeof SnapshotSortingEntitySchema>

export const ClusterSubnetGroupsSchema = z.array(z.intersection(ClusterSubnetGroupSchema, z.any()))

export type ClusterSubnetGroups = z.infer<typeof ClusterSubnetGroupsSchema>

export const ClusterSubnetGroupMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ClusterSubnetGroups: z
      .intersection(
        ClusterSubnetGroupsSchema,
        z.any().meta({ description: 'A list of <a>ClusterSubnetGroup</a> instances. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output from the <a>DescribeClusterSubnetGroups</a> action. ' })

export type ClusterSubnetGroupMessage = z.infer<typeof ClusterSubnetGroupMessageSchema>

export const SupportedOperationSchema = z
  .object({
    OperationName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A list of the supported operations.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the operations that are allowed on a maintenance track.' })

export type SupportedOperation = z.infer<typeof SupportedOperationSchema>

export const SupportedOperationListSchema = z.array(
  z.intersection(SupportedOperationSchema, z.any()),
)

export type SupportedOperationList = z.infer<typeof SupportedOperationListSchema>

export const UpdateTargetSchema = z
  .object({
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the new maintenance track.' }),
      )
      .exactOptional(),
    DatabaseVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cluster version for the new maintenance track.' }),
      )
      .exactOptional(),
    SupportedOperations: z
      .intersection(
        SupportedOperationListSchema,
        z.any().meta({ description: 'A list of operations supported by the maintenance track.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A maintenance track that you can switch the current track to.' })

export type UpdateTarget = z.infer<typeof UpdateTargetSchema>

export const EligibleTracksToUpdateListSchema = z.array(z.intersection(UpdateTargetSchema, z.any()))

export type EligibleTracksToUpdateList = z.infer<typeof EligibleTracksToUpdateListSchema>

export const MaintenanceTrackSchema = z
  .object({
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the maintenance track. Possible values are <code>current</code> and <code>trailing</code>.',
          }),
      )
      .exactOptional(),
    DatabaseVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number for the cluster release.' }),
      )
      .exactOptional(),
    UpdateTargets: z
      .intersection(
        EligibleTracksToUpdateListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <a>UpdateTarget</a> objects to update with the maintenance track. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a maintenance track that determines which Amazon Redshift version to apply during a maintenance window. If the value for <code>MaintenanceTrack</code> is <code>current</code>, the cluster is updated to the most recently certified maintenance release. If the value is <code>trailing</code>, the cluster is updated to the previously certified maintenance release. ',
  })

export type MaintenanceTrack = z.infer<typeof MaintenanceTrackSchema>

export const TrackListSchema = z.array(z.intersection(MaintenanceTrackSchema, z.any()))

export type TrackList = z.infer<typeof TrackListSchema>

export const TrackListMessageSchema = z.object({
  MaintenanceTracks: z
    .intersection(
      TrackListSchema,
      z
        .any()
        .meta({
          description:
            'A list of maintenance tracks output by the <code>DescribeClusterTracks</code> operation. ',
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
            'The starting point to return a set of response tracklist records. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
    )
    .exactOptional(),
})

export type TrackListMessage = z.infer<typeof TrackListMessageSchema>

export const ClusterVersionSchema = z
  .object({
    ClusterVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version number used by the cluster.' }),
      )
      .exactOptional(),
    ClusterParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the cluster parameter group family for the cluster.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the cluster version.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a cluster version, including the parameter group family and description of the version.',
  })

export type ClusterVersion = z.infer<typeof ClusterVersionSchema>

export const ClusterVersionListSchema = z.array(z.intersection(ClusterVersionSchema, z.any()))

export type ClusterVersionList = z.infer<typeof ClusterVersionListSchema>

export const ClusterVersionsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ClusterVersions: z
      .intersection(
        ClusterVersionListSchema,
        z.any().meta({ description: 'A list of <code>Version</code> elements. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output from the <a>DescribeClusterVersions</a> action. ' })

export type ClusterVersionsMessage = z.infer<typeof ClusterVersionsMessageSchema>

export const ClusterListSchema = z.array(z.intersection(ClusterSchema, z.any()))

export type ClusterList = z.infer<typeof ClusterListSchema>

export const ClustersMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    Clusters: z
      .intersection(
        ClusterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>Cluster</code> objects, where each object describes one cluster. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output from the <a>DescribeClusters</a> action. ' })

export type ClustersMessage = z.infer<typeof ClustersMessageSchema>

export const DataShareListSchema = z.array(DataShareSchema)

export type DataShareList = z.infer<typeof DataShareListSchema>

export const DescribeDataSharesResultSchema = z.object({
  DataShares: z
    .intersection(
      DataShareListSchema,
      z.any().meta({ description: 'The results returned from describing datashares.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesResult = z.infer<typeof DescribeDataSharesResultSchema>

export const DescribeDataSharesForConsumerResultSchema = z.object({
  DataShares: z
    .intersection(
      DataShareListSchema,
      z.any().meta({ description: 'Shows the results of datashares available for consumers.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesForConsumerResult = z.infer<
  typeof DescribeDataSharesForConsumerResultSchema
>

export const DescribeDataSharesForProducerResultSchema = z.object({
  DataShares: z
    .intersection(
      DataShareListSchema,
      z.any().meta({ description: 'Shows the results of datashares available for producers.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesForProducerResult = z.infer<
  typeof DescribeDataSharesForProducerResultSchema
>

export const DefaultClusterParametersSchema = z
  .object({
    ParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cluster parameter group family to which the engine default parameters apply.',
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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersListSchema,
        z.any().meta({ description: 'The list of cluster default parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the default cluster parameters for a parameter group family.' })

export type DefaultClusterParameters = z.infer<typeof DefaultClusterParametersSchema>

export const DescribeDefaultClusterParametersResultSchema = z.object({
  DefaultClusterParameters: DefaultClusterParametersSchema.exactOptional(),
})

export type DescribeDefaultClusterParametersResult = z.infer<
  typeof DescribeDefaultClusterParametersResultSchema
>

export const EndpointAccessesSchema = z.array(EndpointAccessSchema)

export type EndpointAccesses = z.infer<typeof EndpointAccessesSchema>

export const EndpointAccessListSchema = z.object({
  EndpointAccessList: z
    .intersection(
      EndpointAccessesSchema,
      z.any().meta({ description: 'The list of endpoints with access to the cluster.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type EndpointAccessList = z.infer<typeof EndpointAccessListSchema>

export const EndpointAuthorizationsSchema = z.array(EndpointAuthorizationSchema)

export type EndpointAuthorizations = z.infer<typeof EndpointAuthorizationsSchema>

export const EndpointAuthorizationListSchema = z.object({
  EndpointAuthorizationList: z
    .intersection(
      EndpointAuthorizationsSchema,
      z.any().meta({ description: 'The authorizations to an endpoint.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type EndpointAuthorizationList = z.infer<typeof EndpointAuthorizationListSchema>

export const EventInfoMapSchema = z
  .object({
    EventId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of an Amazon Redshift event.' }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z.any().meta({ description: 'The category of an Amazon Redshift event.' }),
      )
      .exactOptional(),
    EventDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of an Amazon Redshift event.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes event information.' })

export type EventInfoMap = z.infer<typeof EventInfoMapSchema>

export const EventInfoMapListSchema = z.array(z.intersection(EventInfoMapSchema, z.any()))

export type EventInfoMapList = z.infer<typeof EventInfoMapListSchema>

export const EventCategoriesMapSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The source type, such as cluster or cluster-snapshot, that the returned categories belong to.',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        EventInfoMapListSchema,
        z.any().meta({ description: 'The events in the event category.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes event categories.' })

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
        z.any().meta({ description: 'A list of event categories descriptions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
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
  .meta({ description: '<p/>' })

export type EventSubscriptionsMessage = z.infer<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = z.enum([
  'cluster',
  'cluster-parameter-group',
  'cluster-security-group',
  'cluster-snapshot',
  'scheduled-action',
])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const EventSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the source of the event.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z.any().meta({ description: 'The source type for this event.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The text of this event.' }))
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the event categories.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: '<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>' }),
      )
      .exactOptional(),
    Date: z
      .intersection(TStampSchema, z.any().meta({ description: 'The date and time of the event.' }))
      .exactOptional(),
    EventId: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the event.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an event.' })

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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        EventListSchema,
        z.any().meta({ description: 'A list of <code>Event</code> instances. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type EventsMessage = z.infer<typeof EventsMessageSchema>

export const HsmClientCertificateListSchema = z.array(
  z.intersection(HsmClientCertificateSchema, z.any()),
)

export type HsmClientCertificateList = z.infer<typeof HsmClientCertificateListSchema>

export const HsmClientCertificateMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    HsmClientCertificates: z
      .intersection(
        HsmClientCertificateListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the identifiers for one or more HSM client certificates used by Amazon Redshift clusters to store and retrieve database encryption keys in an HSM.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type HsmClientCertificateMessage = z.infer<typeof HsmClientCertificateMessageSchema>

export const HsmConfigurationListSchema = z.array(z.intersection(HsmConfigurationSchema, z.any()))

export type HsmConfigurationList = z.infer<typeof HsmConfigurationListSchema>

export const HsmConfigurationMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    HsmConfigurations: z
      .intersection(
        HsmConfigurationListSchema,
        z.any().meta({ description: 'A list of <code>HsmConfiguration</code> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type HsmConfigurationMessage = z.infer<typeof HsmConfigurationMessageSchema>

export const LogDestinationTypeSchema = z.enum(['s3', 'cloudwatch'])

export type LogDestinationType = z.infer<typeof LogDestinationTypeSchema>

export const LogTypeListSchema = z.array(StringSchema)

export type LogTypeList = z.infer<typeof LogTypeListSchema>

export const LoggingStatusSchema = z
  .object({
    LoggingEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' <code>true</code> if logging is on, <code>false</code> if logging is off.',
          }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the S3 bucket where the log files are stored.' }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The prefix applied to the log file names.' }),
      )
      .exactOptional(),
    LastSuccessfulDeliveryTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The last time that logs were delivered.' }),
      )
      .exactOptional(),
    LastFailureTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The last time when logs failed to be delivered.' }),
      )
      .exactOptional(),
    LastFailureMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message indicating that logs failed to be delivered.' }),
      )
      .exactOptional(),
    LogDestinationType: z
      .intersection(
        LogDestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
          }),
      )
      .exactOptional(),
    LogExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of logging for a cluster.' })

export type LoggingStatus = z.infer<typeof LoggingStatusSchema>

export const ModeSchema = z.enum(['standard', 'high-performance'])

export type Mode = z.infer<typeof ModeSchema>

export const NodeConfigurationOptionSchema = z
  .object({
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type, such as, "ds2.8xlarge".' }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of nodes.' }))
      .exactOptional(),
    EstimatedDiskUtilizationPercent: z
      .intersection(
        DoubleOptionalSchema,
        z.any().meta({ description: 'The estimated disk utilizaton percentage.' }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        ModeSchema,
        z.any().meta({ description: 'The category of the node configuration recommendation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of node configurations.' })

export type NodeConfigurationOption = z.infer<typeof NodeConfigurationOptionSchema>

export const NodeConfigurationOptionListSchema = z.array(
  z.intersection(NodeConfigurationOptionSchema, z.any()),
)

export type NodeConfigurationOptionList = z.infer<typeof NodeConfigurationOptionListSchema>

export const NodeConfigurationOptionsMessageSchema = z.object({
  NodeConfigurationOptionList: z
    .intersection(
      NodeConfigurationOptionListSchema,
      z.any().meta({ description: 'A list of valid node configurations.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
    )
    .exactOptional(),
})

export type NodeConfigurationOptionsMessage = z.infer<typeof NodeConfigurationOptionsMessageSchema>

export const NodeConfigurationOptionsFilterNameSchema = z.enum([
  'NodeType',
  'NumberOfNodes',
  'EstimatedDiskUtilizationPercent',
  'Mode',
])

export type NodeConfigurationOptionsFilterName = z.infer<
  typeof NodeConfigurationOptionsFilterNameSchema
>

export const OperatorTypeSchema = z.enum(['eq', 'lt', 'gt', 'le', 'ge', 'in', 'between'])

export type OperatorType = z.infer<typeof OperatorTypeSchema>

export const ValueStringListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ValueStringList = z.infer<typeof ValueStringListSchema>

export const NodeConfigurationOptionsFilterSchema = z
  .object({
    Name: z
      .intersection(
        NodeConfigurationOptionsFilterNameSchema,
        z.any().meta({ description: 'The name of the element to filter.' }),
      )
      .exactOptional(),
    Operator: z
      .intersection(
        OperatorTypeSchema,
        z
          .any()
          .meta({
            description:
              "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ValueStringListSchema,
        z
          .any()
          .meta({
            description:
              'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of elements to filter the returned node configurations.' })

export type NodeConfigurationOptionsFilter = z.infer<typeof NodeConfigurationOptionsFilterSchema>

export const AccessToSnapshotDeniedFaultSchema = z.any()

export type AccessToSnapshotDeniedFault = z.infer<typeof AccessToSnapshotDeniedFaultSchema>

export const AvailabilityZoneListSchema = z.array(z.intersection(AvailabilityZoneSchema, z.any()))

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const OrderableClusterOptionSchema = z
  .object({
    ClusterVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the orderable cluster.' }),
      )
      .exactOptional(),
    ClusterType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cluster type, for example <code>multi-node</code>. ' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type for the orderable cluster.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZoneListSchema,
        z.any().meta({ description: 'A list of availability zones for the orderable cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an orderable cluster option.' })

export type OrderableClusterOption = z.infer<typeof OrderableClusterOptionSchema>

export const OrderableClusterOptionsListSchema = z.array(
  z.intersection(OrderableClusterOptionSchema, z.any()),
)

export type OrderableClusterOptionsList = z.infer<typeof OrderableClusterOptionsListSchema>

export const OrderableClusterOptionsMessageSchema = z
  .object({
    OrderableClusterOptions: z
      .intersection(
        OrderableClusterOptionsListSchema,
        z
          .any()
          .meta({
            description:
              'An <code>OrderableClusterOption</code> structure containing information about orderable options for the cluster.',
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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output from the <a>DescribeOrderableClusterOptions</a> action. ',
  })

export type OrderableClusterOptionsMessage = z.infer<typeof OrderableClusterOptionsMessageSchema>

export const PartnerIntegrationStatusSchema = z.enum([
  'Active',
  'Inactive',
  'RuntimeFailure',
  'ConnectionFailure',
])

export type PartnerIntegrationStatus = z.infer<typeof PartnerIntegrationStatusSchema>

export const PartnerIntegrationStatusMessageSchema = z
  .string()
  .regex(/^[\x20-\x7E]+$/)
  .max(262144)

export type PartnerIntegrationStatusMessage = z.infer<typeof PartnerIntegrationStatusMessageSchema>

export const PartnerIntegrationInfoSchema = z
  .object({
    DatabaseName: z
      .intersection(
        PartnerIntegrationDatabaseNameSchema,
        z
          .any()
          .meta({ description: 'The name of the database that receives data from a partner.' }),
      )
      .exactOptional(),
    PartnerName: z
      .intersection(
        PartnerIntegrationPartnerNameSchema,
        z.any().meta({ description: 'The name of the partner.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        PartnerIntegrationStatusSchema,
        z.any().meta({ description: 'The partner integration status.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        PartnerIntegrationStatusMessageSchema,
        z.any().meta({ description: 'The status message provided by the partner.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date (UTC) that the partner integration was created.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date (UTC) that the partner integration status was last updated by the partner.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a partner integration.' })

export type PartnerIntegrationInfo = z.infer<typeof PartnerIntegrationInfoSchema>

export const PartnerIntegrationInfoListSchema = z.array(
  z.intersection(PartnerIntegrationInfoSchema, z.any()),
)

export type PartnerIntegrationInfoList = z.infer<typeof PartnerIntegrationInfoListSchema>

export const DescribePartnersOutputMessageSchema = z.object({
  PartnerIntegrationInfoList: z
    .intersection(
      PartnerIntegrationInfoListSchema,
      z.any().meta({ description: 'A list of partner integrations.' }),
    )
    .exactOptional(),
})

export type DescribePartnersOutputMessage = z.infer<typeof DescribePartnersOutputMessageSchema>

export const ReservedNodeExchangeStatusListSchema = z.array(
  z.intersection(ReservedNodeExchangeStatusSchema, z.any()),
)

export type ReservedNodeExchangeStatusList = z.infer<typeof ReservedNodeExchangeStatusListSchema>

export const DescribeReservedNodeExchangeStatusOutputMessageSchema = z.object({
  ReservedNodeExchangeStatusDetails: z
    .intersection(
      ReservedNodeExchangeStatusListSchema,
      z
        .any()
        .meta({
          description:
            'The details of the reserved-node exchange request, including the status, request time, source reserved-node identifier, and additional details.',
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
            'A pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request.',
        }),
    )
    .exactOptional(),
})

export type DescribeReservedNodeExchangeStatusOutputMessage = z.infer<
  typeof DescribeReservedNodeExchangeStatusOutputMessageSchema
>

export const ReservedNodeExchangeNotFoundFaultSchema = z.any()

export type ReservedNodeExchangeNotFoundFault = z.infer<
  typeof ReservedNodeExchangeNotFoundFaultSchema
>

export const ReservedNodeOfferingSchema = z
  .object({
    ReservedNodeOfferingId: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering identifier.' }))
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The node type offered by the reserved node offering.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The duration, in seconds, for which the offering will reserve the node.',
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The upfront fixed charge you will pay to purchase the specific reserved node offering.',
          }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The rate you are charged for each hour the cluster that is using the offering is running.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The currency code for the compute nodes offering.' }),
      )
      .exactOptional(),
    OfferingType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
          }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({
            description:
              'The charge to your account regardless of whether you are creating any clusters using the node offering. Recurring charges are only in effect for heavy-utilization reserved nodes.',
          }),
      )
      .exactOptional(),
    ReservedNodeOfferingType: z
      .intersection(ReservedNodeOfferingTypeSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a reserved node offering.' })

export type ReservedNodeOffering = z.infer<typeof ReservedNodeOfferingSchema>

export const ReservedNodeOfferingListSchema = z.array(
  z.intersection(ReservedNodeOfferingSchema, z.any()),
)

export type ReservedNodeOfferingList = z.infer<typeof ReservedNodeOfferingListSchema>

export const ReservedNodeOfferingsMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ReservedNodeOfferings: z
      .intersection(
        ReservedNodeOfferingListSchema,
        z.any().meta({ description: 'A list of <code>ReservedNodeOffering</code> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ReservedNodeOfferingsMessage = z.infer<typeof ReservedNodeOfferingsMessageSchema>

export const ReservedNodeListSchema = z.array(z.intersection(ReservedNodeSchema, z.any()))

export type ReservedNodeList = z.infer<typeof ReservedNodeListSchema>

export const ReservedNodesMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    ReservedNodes: z
      .intersection(
        ReservedNodeListSchema,
        z.any().meta({ description: 'The list of <code>ReservedNode</code> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ReservedNodesMessage = z.infer<typeof ReservedNodesMessageSchema>

export const ScheduledActionListSchema = z.array(z.intersection(ScheduledActionSchema, z.any()))

export type ScheduledActionList = z.infer<typeof ScheduledActionListSchema>

export const ScheduledActionsMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
  ScheduledActions: z
    .intersection(
      ScheduledActionListSchema,
      z.any().meta({ description: 'List of retrieved scheduled actions. ' }),
    )
    .exactOptional(),
})

export type ScheduledActionsMessage = z.infer<typeof ScheduledActionsMessageSchema>

export const ScheduledActionFilterNameSchema = z.enum(['cluster-identifier', 'iam-role'])

export type ScheduledActionFilterName = z.infer<typeof ScheduledActionFilterNameSchema>

export const ScheduledActionFilterSchema = z
  .object({
    Name: z.intersection(
      ScheduledActionFilterNameSchema,
      z.any().meta({ description: 'The type of element to filter. ' }),
    ),
    Values: z.intersection(
      ValueStringListSchema,
      z
        .any()
        .meta({
          description:
            'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
        }),
    ),
  })
  .meta({ description: 'A set of elements to filter the returned scheduled actions. ' })

export type ScheduledActionFilter = z.infer<typeof ScheduledActionFilterSchema>

export const SnapshotCopyGrantListSchema = z.array(z.intersection(SnapshotCopyGrantSchema, z.any()))

export type SnapshotCopyGrantList = z.infer<typeof SnapshotCopyGrantListSchema>

export const SnapshotCopyGrantMessageSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          }),
      )
      .exactOptional(),
    SnapshotCopyGrants: z
      .intersection(
        SnapshotCopyGrantListSchema,
        z.any().meta({ description: 'The list of <code>SnapshotCopyGrant</code> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type SnapshotCopyGrantMessage = z.infer<typeof SnapshotCopyGrantMessageSchema>

export const SnapshotScheduleListSchema = z.array(z.intersection(SnapshotScheduleSchema, z.any()))

export type SnapshotScheduleList = z.infer<typeof SnapshotScheduleListSchema>

export const DescribeSnapshotSchedulesOutputMessageSchema = z.object({
  SnapshotSchedules: z
    .intersection(
      SnapshotScheduleListSchema,
      z.any().meta({ description: 'A list of SnapshotSchedules.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeSnapshotSchedulesOutputMessage = z.infer<
  typeof DescribeSnapshotSchedulesOutputMessageSchema
>

export const CustomerStorageMessageSchema = z.object({
  TotalBackupSizeInMegaBytes: z
    .intersection(
      DoubleSchema,
      z.any().meta({ description: 'The total amount of storage currently used for snapshots.' }),
    )
    .exactOptional(),
  TotalProvisionedStorageInMegaBytes: z
    .intersection(
      DoubleSchema,
      z.any().meta({ description: 'The total amount of storage currently provisioned.' }),
    )
    .exactOptional(),
})

export type CustomerStorageMessage = z.infer<typeof CustomerStorageMessageSchema>

export const TableRestoreStatusTypeSchema = z.enum([
  'PENDING',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'CANCELED',
])

export type TableRestoreStatusType = z.infer<typeof TableRestoreStatusTypeSchema>

export const TableRestoreStatusSchema = z
  .object({
    TableRestoreRequestId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the table restore request.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TableRestoreStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that describes the current state of the table restore request.</p> <p>Valid Values: <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code> </p>',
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
              'A description of the status of the table restore request. Status values include <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code>.',
          }),
      )
      .exactOptional(),
    RequestTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the table restore request was made, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    ProgressInMegaBytes: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description: 'The amount of data restored to the new table so far, in megabytes (MB).',
          }),
      )
      .exactOptional(),
    TotalDataInMegaBytes: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description: 'The total amount of data to restore to the new table, in megabytes (MB).',
          }),
      )
      .exactOptional(),
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Amazon Redshift cluster that the table is being restored to.',
          }),
      )
      .exactOptional(),
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the snapshot that the table is being restored from.',
          }),
      )
      .exactOptional(),
    SourceDatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source database that contains the table being restored.',
          }),
      )
      .exactOptional(),
    SourceSchemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source schema that contains the table being restored.',
          }),
      )
      .exactOptional(),
    SourceTableName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the source table being restored.' }),
      )
      .exactOptional(),
    TargetDatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database to restore the table to.' }),
      )
      .exactOptional(),
    TargetSchemaName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the schema to restore the table to.' }),
      )
      .exactOptional(),
    NewTableName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the table to create as a result of the table restore request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the status of a <a>RestoreTableFromClusterSnapshot</a> operation.',
  })

export type TableRestoreStatus = z.infer<typeof TableRestoreStatusSchema>

export const TableRestoreStatusListSchema = z.array(
  z.intersection(TableRestoreStatusSchema, z.any()),
)

export type TableRestoreStatusList = z.infer<typeof TableRestoreStatusListSchema>

export const TableRestoreStatusMessageSchema = z
  .object({
    TableRestoreStatusDetails: z
      .intersection(
        TableRestoreStatusListSchema,
        z
          .any()
          .meta({
            description: 'A list of status details for one or more table restore requests.',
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
              'A pagination token that can be used in a subsequent <a>DescribeTableRestoreStatus</a> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type TableRestoreStatusMessage = z.infer<typeof TableRestoreStatusMessageSchema>

export const TableRestoreNotFoundFaultSchema = z.any()

export type TableRestoreNotFoundFault = z.infer<typeof TableRestoreNotFoundFaultSchema>

export const TaggedResourceSchema = z
  .object({
    Tag: z
      .intersection(TagSchema, z.any().meta({ description: 'The tag for the resource.' }))
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) with which the tag is associated, for example: <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of resource with which the tag is associated. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Constructing an Amazon Redshift Amazon Resource Name (ARN)</a> in the Amazon Redshift Cluster Management Guide. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A tag and its associated resource.' })

export type TaggedResource = z.infer<typeof TaggedResourceSchema>

export const TaggedResourceListSchema = z.array(z.intersection(TaggedResourceSchema, z.any()))

export type TaggedResourceList = z.infer<typeof TaggedResourceListSchema>

export const TaggedResourceListMessageSchema = z
  .object({
    TaggedResources: z
      .intersection(
        TaggedResourceListSchema,
        z.any().meta({ description: 'A list of tags with their associated resources.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type TaggedResourceListMessage = z.infer<typeof TaggedResourceListMessageSchema>

export const UsageLimitsSchema = z.array(UsageLimitSchema)

export type UsageLimits = z.infer<typeof UsageLimitsSchema>

export const UsageLimitListSchema = z.object({
  UsageLimits: z
    .intersection(
      UsageLimitsSchema,
      z
        .any()
        .meta({ description: 'Contains the output from the <a>DescribeUsageLimits</a> action. ' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
    )
    .exactOptional(),
})

export type UsageLimitList = z.infer<typeof UsageLimitListSchema>

export const DisableSnapshotCopyResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type DisableSnapshotCopyResult = z.infer<typeof DisableSnapshotCopyResultSchema>

export const SnapshotCopyAlreadyDisabledFaultSchema = z.any()

export type SnapshotCopyAlreadyDisabledFault = z.infer<
  typeof SnapshotCopyAlreadyDisabledFaultSchema
>

export const BucketNotFoundFaultSchema = z.any()

export type BucketNotFoundFault = z.infer<typeof BucketNotFoundFaultSchema>

export const InsufficientS3BucketPolicyFaultSchema = z.any()

export type InsufficientS3BucketPolicyFault = z.infer<typeof InsufficientS3BucketPolicyFaultSchema>

export const InvalidS3KeyPrefixFaultSchema = z.any()

export type InvalidS3KeyPrefixFault = z.infer<typeof InvalidS3KeyPrefixFaultSchema>

export const InvalidS3BucketNameFaultSchema = z.any()

export type InvalidS3BucketNameFault = z.infer<typeof InvalidS3BucketNameFaultSchema>

export const EnableSnapshotCopyResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type EnableSnapshotCopyResult = z.infer<typeof EnableSnapshotCopyResultSchema>

export const IncompatibleOrderableOptionsSchema = z.any()

export type IncompatibleOrderableOptions = z.infer<typeof IncompatibleOrderableOptionsSchema>

export const CopyToRegionDisabledFaultSchema = z.any()

export type CopyToRegionDisabledFault = z.infer<typeof CopyToRegionDisabledFaultSchema>

export const SnapshotCopyAlreadyEnabledFaultSchema = z.any()

export type SnapshotCopyAlreadyEnabledFault = z.infer<typeof SnapshotCopyAlreadyEnabledFaultSchema>

export const UnknownSnapshotCopyRegionFaultSchema = z.any()

export type UnknownSnapshotCopyRegionFault = z.infer<typeof UnknownSnapshotCopyRegionFaultSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const ClusterCredentialsSchema = z
  .object({
    DbUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A database user name that is authorized to log on to the database <code>DbName</code> using the password <code>DbPassword</code>. If the specified DbUser exists in the database, the new user name has the same database permissions as the the user named in DbUser. By default, the user is added to PUBLIC. If the <code>DbGroups</code> parameter is specifed, <code>DbUser</code> is added to the listed groups for any sessions created using these credentials.',
          }),
      )
      .exactOptional(),
    DbPassword: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'A temporary password that authorizes the user name returned by <code>DbUser</code> to log on to the database <code>DbName</code>. ',
          }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The date and time the password in <code>DbPassword</code> expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Temporary credentials with authorization to log on to an Amazon Redshift database. ',
  })

export type ClusterCredentials = z.infer<typeof ClusterCredentialsSchema>

export const ClusterExtendedCredentialsSchema = z.object({
  DbUser: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A database user name that you provide when you connect to a database. The database user is mapped 1:1 to the source IAM identity. ',
        }),
    )
    .exactOptional(),
  DbPassword: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description: 'A temporary password that you provide when you connect to a database.',
        }),
    )
    .exactOptional(),
  Expiration: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'The time (UTC) when the temporary password expires. After this timestamp, a log in with the temporary password fails.',
        }),
    )
    .exactOptional(),
  NextRefreshTime: z
    .intersection(TStampSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
})

export type ClusterExtendedCredentials = z.infer<typeof ClusterExtendedCredentialsSchema>

export const ReservedNodeConfigurationOptionSchema = z
  .object({
    SourceReservedNode: ReservedNodeSchema.exactOptional(),
    TargetReservedNodeCount: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The target reserved-node count.' }))
      .exactOptional(),
    TargetReservedNodeOffering: ReservedNodeOfferingSchema.exactOptional(),
  })
  .meta({
    description:
      "Details for a reserved-node exchange. Examples include the node type for a reserved node, the price for a node, the node's state, and other details.",
  })

export type ReservedNodeConfigurationOption = z.infer<typeof ReservedNodeConfigurationOptionSchema>

export const ReservedNodeConfigurationOptionListSchema = z.array(
  z.intersection(ReservedNodeConfigurationOptionSchema, z.any()),
)

export type ReservedNodeConfigurationOptionList = z.infer<
  typeof ReservedNodeConfigurationOptionListSchema
>

export const GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request.',
        }),
    )
    .exactOptional(),
  ReservedNodeConfigurationOptionList: z
    .intersection(
      ReservedNodeConfigurationOptionListSchema,
      z
        .any()
        .meta({
          description:
            'the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node. Details include the node type, the price, the node count, and the offering type.',
        }),
    )
    .exactOptional(),
})

export type GetReservedNodeExchangeConfigurationOptionsOutputMessage = z.infer<
  typeof GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema
>

export const GetReservedNodeExchangeOfferingsOutputMessageSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>GetReservedNodeExchangeOfferings</code> request exceed the value specified in MaxRecords, Amazon Redshift returns a value in the marker field of the response. You can retrieve the next set of response records by providing the returned marker value in the marker parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
  ReservedNodeOfferings: z
    .intersection(
      ReservedNodeOfferingListSchema,
      z.any().meta({ description: 'Returns an array of <a>ReservedNodeOffering</a> objects.' }),
    )
    .exactOptional(),
})

export type GetReservedNodeExchangeOfferingsOutputMessage = z.infer<
  typeof GetReservedNodeExchangeOfferingsOutputMessageSchema
>

export const ModifyAquaOutputMessageSchema = z.object({
  AquaConfiguration: z
    .intersection(
      AquaConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
        }),
    )
    .exactOptional(),
})

export type ModifyAquaOutputMessage = z.infer<typeof ModifyAquaOutputMessageSchema>

export const ModifyAuthenticationProfileResultSchema = z.object({
  AuthenticationProfileName: z
    .intersection(
      AuthenticationProfileNameStringSchema,
      z.any().meta({ description: 'The name of the authentication profile that was replaced.' }),
    )
    .exactOptional(),
  AuthenticationProfileContent: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The updated content of the authentication profile in JSON format.' }),
    )
    .exactOptional(),
})

export type ModifyAuthenticationProfileResult = z.infer<
  typeof ModifyAuthenticationProfileResultSchema
>

export const ModifyClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type ModifyClusterResult = z.infer<typeof ModifyClusterResultSchema>

export const UnsupportedOptionFaultSchema = z.any()

export type UnsupportedOptionFault = z.infer<typeof UnsupportedOptionFaultSchema>

export const TableLimitExceededFaultSchema = z.any()

export type TableLimitExceededFault = z.infer<typeof TableLimitExceededFaultSchema>

export const ModifyClusterDbRevisionResultSchema = z.object({
  Cluster: ClusterSchema.exactOptional(),
})

export type ModifyClusterDbRevisionResult = z.infer<typeof ModifyClusterDbRevisionResultSchema>

export const ClusterOnLatestRevisionFaultSchema = z.any()

export type ClusterOnLatestRevisionFault = z.infer<typeof ClusterOnLatestRevisionFaultSchema>

export const ModifyClusterIamRolesResultSchema = z.object({
  Cluster: ClusterSchema.exactOptional(),
})

export type ModifyClusterIamRolesResult = z.infer<typeof ModifyClusterIamRolesResultSchema>

export const ModifyClusterMaintenanceResultSchema = z.object({
  Cluster: ClusterSchema.exactOptional(),
})

export type ModifyClusterMaintenanceResult = z.infer<typeof ModifyClusterMaintenanceResultSchema>

export const ClusterParameterGroupNameMessageSchema = z
  .object({
    ParameterGroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the cluster parameter group.' }),
      )
      .exactOptional(),
    ParameterGroupStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parameter group. For example, if you made a change to a parameter group name-value pair, then the change could be pending a reboot of an associated cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ClusterParameterGroupNameMessage = z.infer<
  typeof ClusterParameterGroupNameMessageSchema
>

export const ModifyClusterSnapshotResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type ModifyClusterSnapshotResult = z.infer<typeof ModifyClusterSnapshotResultSchema>

export const ModifyClusterSubnetGroupResultSchema = z.object({
  ClusterSubnetGroup: ClusterSubnetGroupSchema.exactOptional(),
})

export type ModifyClusterSubnetGroupResult = z.infer<typeof ModifyClusterSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = z.any()

export type SubnetAlreadyInUse = z.infer<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = z.object({
  EventSubscription: EventSubscriptionSchema.exactOptional(),
})

export type ModifyEventSubscriptionResult = z.infer<typeof ModifyEventSubscriptionResultSchema>

export const ModifySnapshotCopyRetentionPeriodResultSchema = z.object({
  Cluster: ClusterSchema.exactOptional(),
})

export type ModifySnapshotCopyRetentionPeriodResult = z.infer<
  typeof ModifySnapshotCopyRetentionPeriodResultSchema
>

export const SnapshotCopyDisabledFaultSchema = z.any()

export type SnapshotCopyDisabledFault = z.infer<typeof SnapshotCopyDisabledFaultSchema>

export const SnapshotScheduleUpdateInProgressFaultSchema = z.any()

export type SnapshotScheduleUpdateInProgressFault = z.infer<
  typeof SnapshotScheduleUpdateInProgressFaultSchema
>

export const PauseClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type PauseClusterResult = z.infer<typeof PauseClusterResultSchema>

export const PurchaseReservedNodeOfferingResultSchema = z.object({
  ReservedNode: ReservedNodeSchema.exactOptional(),
})

export type PurchaseReservedNodeOfferingResult = z.infer<
  typeof PurchaseReservedNodeOfferingResultSchema
>

export const ReservedNodeQuotaExceededFaultSchema = z.any()

export type ReservedNodeQuotaExceededFault = z.infer<typeof ReservedNodeQuotaExceededFaultSchema>

export const RebootClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type RebootClusterResult = z.infer<typeof RebootClusterResultSchema>

export const ResizeClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type ResizeClusterResult = z.infer<typeof ResizeClusterResultSchema>

export const RestoreFromClusterSnapshotResultSchema = z.object({
  Cluster: ClusterSchema.exactOptional(),
})

export type RestoreFromClusterSnapshotResult = z.infer<
  typeof RestoreFromClusterSnapshotResultSchema
>

export const InvalidRestoreFaultSchema = z.any()

export type InvalidRestoreFault = z.infer<typeof InvalidRestoreFaultSchema>

export const RestoreTableFromClusterSnapshotResultSchema = z.object({
  TableRestoreStatus: TableRestoreStatusSchema.exactOptional(),
})

export type RestoreTableFromClusterSnapshotResult = z.infer<
  typeof RestoreTableFromClusterSnapshotResultSchema
>

export const InProgressTableRestoreQuotaExceededFaultSchema = z.any()

export type InProgressTableRestoreQuotaExceededFault = z.infer<
  typeof InProgressTableRestoreQuotaExceededFaultSchema
>

export const InvalidTableRestoreArgumentFaultSchema = z.any()

export type InvalidTableRestoreArgumentFault = z.infer<
  typeof InvalidTableRestoreArgumentFaultSchema
>

export const ResumeClusterResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type ResumeClusterResult = z.infer<typeof ResumeClusterResultSchema>

export const RevokeClusterSecurityGroupIngressResultSchema = z.object({
  ClusterSecurityGroup: ClusterSecurityGroupSchema.exactOptional(),
})

export type RevokeClusterSecurityGroupIngressResult = z.infer<
  typeof RevokeClusterSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = z.any()

export type AuthorizationNotFoundFault = z.infer<typeof AuthorizationNotFoundFaultSchema>

export const EndpointAuthorizationNotFoundFaultSchema = z.any()

export type EndpointAuthorizationNotFoundFault = z.infer<
  typeof EndpointAuthorizationNotFoundFaultSchema
>

export const RevokeSnapshotAccessResultSchema = z.object({
  Snapshot: SnapshotSchema.exactOptional(),
})

export type RevokeSnapshotAccessResult = z.infer<typeof RevokeSnapshotAccessResultSchema>

export const RotateEncryptionKeyResultSchema = z.object({ Cluster: ClusterSchema.exactOptional() })

export type RotateEncryptionKeyResult = z.infer<typeof RotateEncryptionKeyResultSchema>

export const AcceptReservedNodeExchangeInputMessageSchema = z.object({
  ReservedNodeId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A string representing the node identifier of the DC1 Reserved Node to be exchanged.',
      }),
  ),
  TargetReservedNodeOfferingId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the DC2 Reserved Node offering to be used for the exchange. You can obtain the value for the parameter by calling <a>GetReservedNodeExchangeOfferings</a> ',
      }),
  ),
})

export type AcceptReservedNodeExchangeInputMessage = z.infer<
  typeof AcceptReservedNodeExchangeInputMessageSchema
>

export const ActionTypeSchema = z.enum([
  'restore-cluster',
  'recommend-node-config',
  'resize-cluster',
])

export type ActionType = z.infer<typeof ActionTypeSchema>

export const AssociateDataShareConsumerMessageSchema = z.object({
  DataShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the datashare that the consumer is to use with the account or the namespace.',
      }),
  ),
  AssociateEntireAccount: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies whether the datashare is associated with the entire account.',
        }),
    )
    .exactOptional(),
  ConsumerArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the consumer that is associated with the datashare.',
        }),
    )
    .exactOptional(),
  ConsumerRegion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'From a datashare consumer account, associates a datashare with all existing and future namespaces in the specified Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type AssociateDataShareConsumerMessage = z.infer<
  typeof AssociateDataShareConsumerMessageSchema
>

export const AttributeNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AttributeNameList = z.infer<typeof AttributeNameListSchema>

export const AuthorizeClusterSecurityGroupIngressMessageSchema = z
  .object({
    ClusterSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the security group to which the ingress rule is added.',
        }),
    ),
    CIDRIP: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The IP range to be added the Amazon Redshift security group.' }),
      )
      .exactOptional(),
    EC2SecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The EC2 security group to be added the Amazon Redshift security group.',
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
              '<p>The Amazon Web Services account number of the owner of the security group specified by the <i>EC2SecurityGroupName</i> parameter. The Amazon Web Services Access Key ID is not an acceptable value. </p> <p>Example: <code>111122223333</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type AuthorizeClusterSecurityGroupIngressMessage = z.infer<
  typeof AuthorizeClusterSecurityGroupIngressMessageSchema
>

export const AuthorizeDataShareMessageSchema = z.object({
  DataShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the datashare that producers are to authorize sharing for.',
      }),
  ),
  ConsumerIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the data consumer that is authorized to access the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      }),
  ),
})

export type AuthorizeDataShareMessage = z.infer<typeof AuthorizeDataShareMessageSchema>

export const AuthorizeEndpointAccessMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster identifier of the cluster to grant access to.' }),
    )
    .exactOptional(),
  Account: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Web Services account ID to grant access to.' }),
  ),
  VpcIds: z
    .intersection(
      VpcIdentifierListSchema,
      z
        .any()
        .meta({ description: 'The virtual private cloud (VPC) identifiers to grant access to.' }),
    )
    .exactOptional(),
})

export type AuthorizeEndpointAccessMessage = z.infer<typeof AuthorizeEndpointAccessMessageSchema>

export const AuthorizeSnapshotAccessMessageSchema = z
  .object({
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the snapshot the account is authorized to restore.',
          }),
      )
      .exactOptional(),
    SnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the snapshot to authorize access to.',
          }),
      )
      .exactOptional(),
    SnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
          }),
      )
      .exactOptional(),
    AccountWithRestoreAccess: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the Amazon Web Services account authorized to restore the specified snapshot.</p> <p>To share a snapshot with Amazon Web Services Support, specify amazon-redshift-support.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type AuthorizeSnapshotAccessMessage = z.infer<typeof AuthorizeSnapshotAccessMessageSchema>

export const DeleteClusterSnapshotMessageListSchema = z.array(
  z.intersection(DeleteClusterSnapshotMessageSchema, z.any()),
)

export type DeleteClusterSnapshotMessageList = z.infer<
  typeof DeleteClusterSnapshotMessageListSchema
>

export const BatchDeleteClusterSnapshotsRequestSchema = z.object({
  Identifiers: z.intersection(
    DeleteClusterSnapshotMessageListSchema,
    z
      .any()
      .meta({ description: 'A list of identifiers for the snapshots that you want to delete.' }),
  ),
})

export type BatchDeleteClusterSnapshotsRequest = z.infer<
  typeof BatchDeleteClusterSnapshotsRequestSchema
>

export const BatchModifyClusterSnapshotsMessageSchema = z.object({
  SnapshotIdentifierList: z.intersection(
    SnapshotIdentifierListSchema,
    z.any().meta({ description: 'A list of snapshot identifiers you want to modify.' }),
  ),
  ManualSnapshotRetentionPeriod: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of days that a manual snapshot is retained. If you specify the value -1, the manual snapshot is retained indefinitely.</p> <p>The number must be either -1 or an integer between 1 and 3,653.</p> <p>If you decrease the manual snapshot retention period from its current value, existing manual snapshots that fall outside of the new retention period will return an error. If you want to suppress the errors and delete the snapshots, use the force option. </p>',
        }),
    )
    .exactOptional(),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A boolean value indicating whether to override an exception if the retention period has passed. ',
        }),
    )
    .exactOptional(),
})

export type BatchModifyClusterSnapshotsMessage = z.infer<
  typeof BatchModifyClusterSnapshotsMessageSchema
>

export const CancelResizeMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the cluster that you want to cancel a resize operation for.',
      }),
  ),
})

export type CancelResizeMessage = z.infer<typeof CancelResizeMessageSchema>

export const ClusterSecurityGroupNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type ClusterSecurityGroupNameList = z.infer<typeof ClusterSecurityGroupNameListSchema>

export const CopyClusterSnapshotMessageSchema = z
  .object({
    SourceSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the source snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid automated snapshot whose state is <code>available</code>.</p> </li> </ul>',
        }),
    ),
    SourceSnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid cluster.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetSnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier given to the new manual snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for the Amazon Web Services account that is making the request.</p> </li> </ul>',
        }),
    ),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CopyClusterSnapshotMessage = z.infer<typeof CopyClusterSnapshotMessageSchema>

export const CreateAuthenticationProfileMessageSchema = z.object({
  AuthenticationProfileName: z.intersection(
    AuthenticationProfileNameStringSchema,
    z.any().meta({ description: 'The name of the authentication profile to be created.' }),
  ),
  AuthenticationProfileContent: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      }),
  ),
})

export type CreateAuthenticationProfileMessage = z.infer<
  typeof CreateAuthenticationProfileMessageSchema
>

export const VpcSecurityGroupIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type VpcSecurityGroupIdList = z.infer<typeof VpcSecurityGroupIdListSchema>

export const IamRoleArnListSchema = z.array(z.intersection(StringSchema, z.any()))

export type IamRoleArnList = z.infer<typeof IamRoleArnListSchema>

export const CreateClusterMessageSchema = z
  .object({
    DBName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the first database to be created when the cluster is created.</p> <p>To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_creating_database.html">Create a Database</a> in the Amazon Redshift Database Developer Guide. </p> <p>Default: <code>dev</code> </p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>Must contain only lowercase letters.</p> </li> <li> <p>Cannot be a word that is reserved by the service. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. The identifier also appears in the Amazon Redshift console.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>myexamplecluster</code> </p>',
        }),
    ),
    ClusterType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the cluster. When cluster type is specified as</p> <ul> <li> <p> <code>single-node</code>, the <b>NumberOfNodes</b> parameter is not required.</p> </li> <li> <p> <code>multi-node</code>, the <b>NumberOfNodes</b> parameter is required.</p> </li> </ul> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p> <p>Default: <code>multi-node</code> </p>',
          }),
      )
      .exactOptional(),
    NodeType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The node type to be provisioned for the cluster. For information about node types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
        }),
    ),
    MasterUsername: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user name associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 - 128 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Must not contain a colon (:) or a slash (/).</p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
        }),
    ),
    MasterUserPassword: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
        }),
    ),
    ClusterSecurityGroups: z
      .intersection(
        ClusterSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p>',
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
              '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p>',
          }),
      )
      .exactOptional(),
    ClusterSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a cluster subnet group to be associated with this cluster.</p> <p>If this parameter is not provided the resulting cluster will be deployed outside virtual private cloud (VPC).</p>',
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
              '<p>The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. For example, if you have several EC2 instances running in a specific Availability Zone, then you might want the cluster to be provisioned in the same zone in order to decrease network latency.</p> <p>Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint.</p> <p>Example: <code>us-east-2d</code> </p> <p>Constraint: The specified Availability Zone must be in the same region as the current endpoint.</p>',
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
              '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: A 30-minute window selected at random from an 8-hour block of time per region, occurring on a random day of the week. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    ClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: <code>1</code> </p> <p>Constraints: Must be a value from 0 to 35.</p>",
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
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
              '<p>The port number on which the cluster accepts incoming connections.</p> <p>The cluster is accessible only via the JDBC and ODBC connection strings. Part of the connection string requires the port on which the cluster will listen for incoming connections.</p> <p>Default: <code>5439</code> </p> <p>Valid Values: <code>1150-65535</code> </p>',
          }),
      )
      .exactOptional(),
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the Amazon Redshift engine software that you want to deploy on the cluster.</p> <p>The version selected runs on all the nodes in the cluster.</p> <p>Constraints: Only version 1.0 is currently available.</p> <p>Example: <code>1.0</code> </p>',
          }),
      )
      .exactOptional(),
    AllowVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster.</p> <p>When a new major version of the Amazon Redshift engine is released, you can request that the service automatically apply upgrades during the maintenance window to the Amazon Redshift engine that is running on your cluster.</p> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of compute nodes in the cluster. This parameter is required when the <b>ClusterType</b> parameter is specified as <code>multi-node</code>. </p> <p>For information about determining how many nodes you need, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>If you don\'t specify this parameter, you get a single-node cluster. When requesting a multi-node cluster, you must specify the number of nodes that you want in the cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints: Value must be at least 1 and no more than 100.</p>',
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
              'If <code>true</code>, the cluster can be accessed from a public network. ',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, the data in the cluster is encrypted at rest. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          }),
      )
      .exactOptional(),
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          }),
      )
      .exactOptional(),
    ElasticIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. Don\'t specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    AdditionalInfo: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved.' }))
      .exactOptional(),
    IamRoles: z
      .intersection(
        IamRoleArnListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "An optional parameter for the name of the maintenance track for the cluster. If you don't provide a maintenance track name, the cluster is assigned to the <code>current</code> track.",
          }),
      )
      .exactOptional(),
    SnapshotScheduleIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the snapshot schedule.' }),
      )
      .exactOptional(),
    AvailabilityZoneRelocation: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is created.',
          }),
      )
      .exactOptional(),
    AquaConfigurationStatus: z
      .intersection(
        AquaConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          }),
      )
      .exactOptional(),
    DefaultIamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was created. ',
          }),
      )
      .exactOptional(),
    LoadSampleData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A flag that specifies whether to load sample data once the cluster is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateClusterMessage = z.infer<typeof CreateClusterMessageSchema>

export const CreateClusterParameterGroupMessageSchema = z
  .object({
    ParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique withing your Amazon Web Services account.</p> </li> </ul> <note> <p>This value is stored as a lower-case string.</p> </note>',
        }),
    ),
    ParameterGroupFamily: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Redshift engine version to which the cluster parameter group applies. The cluster engine version determines the set of parameters.</p> <p>To get a list of valid parameter group family names, you can call <a>DescribeClusterParameterGroups</a>. By default, Amazon Redshift returns a list of all the parameter groups that are owned by your Amazon Web Services account, including the default parameter groups for each Amazon Redshift engine version. The parameter group family names associated with the default parameter groups provide you the valid values. For example, a valid family name is "redshift-1.0". </p>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the parameter group.' }),
    ),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateClusterParameterGroupMessage = z.infer<
  typeof CreateClusterParameterGroupMessageSchema
>

export const CreateClusterSecurityGroupMessageSchema = z
  .object({
    ClusterSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the security group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all security groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesecuritygroup</code> </p>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the security group.' }),
    ),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateClusterSecurityGroupMessage = z.infer<
  typeof CreateClusterSecurityGroupMessageSchema
>

export const CreateClusterSnapshotMessageSchema = z
  .object({
    SnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for the snapshot that you are requesting. This identifier must be unique for all snapshots within the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>',
        }),
    ),
    ClusterIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster identifier for which you want a snapshot.' }),
    ),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateClusterSnapshotMessage = z.infer<typeof CreateClusterSnapshotMessageSchema>

export const SubnetIdentifierListSchema = z.array(z.intersection(StringSchema, z.any()))

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateClusterSubnetGroupMessageSchema = z
  .object({
    ClusterSubnetGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the subnet group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all subnet groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesubnetgroup</code> </p>',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description for the subnet group.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
        }),
    ),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateClusterSubnetGroupMessage = z.infer<typeof CreateClusterSubnetGroupMessageSchema>

export const CreateEndpointAccessMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster identifier of the cluster to access.' }),
    )
    .exactOptional(),
  ResourceOwner: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID of the owner of the cluster. This is only required if the cluster is in another Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  EndpointName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Redshift-managed VPC endpoint name.</p> <p>An endpoint name must contain 1-30 characters. Valid characters are A-Z, a-z, 0-9, and hyphen(-). The first character must be a letter. The name can't contain two consecutive hyphens or end with a hyphen.</p>",
      }),
  ),
  SubnetGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The subnet group from which Amazon Redshift chooses the subnet to deploy the endpoint.',
      }),
  ),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'The security group that defines the ports, protocols, and sources for inbound traffic that you are authorizing into your endpoint.',
        }),
    )
    .exactOptional(),
})

export type CreateEndpointAccessMessage = z.infer<typeof CreateEndpointAccessMessageSchema>

export const CreateEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the event subscription to be created.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    SnsTopicArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        }),
    ),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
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
              '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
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
              '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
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
              'A boolean value; set to <code>true</code> to activate the subscription, and set to <code>false</code> to create the subscription but not activate it. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateEventSubscriptionMessage = z.infer<typeof CreateEventSubscriptionMessageSchema>

export const CreateHsmClientCertificateMessageSchema = z
  .object({
    HsmClientCertificateIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier to be assigned to the new HSM client certificate that the cluster will use to connect to the HSM to use the database encryption keys.',
        }),
    ),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateHsmClientCertificateMessage = z.infer<
  typeof CreateHsmClientCertificateMessageSchema
>

export const CreateHsmConfigurationMessageSchema = z
  .object({
    HsmConfigurationIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier to be assigned to the new Amazon Redshift HSM configuration.',
        }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A text description of the HSM configuration to be created.' }),
    ),
    HsmIpAddress: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IP address that the Amazon Redshift cluster must use to access the HSM.',
        }),
    ),
    HsmPartitionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
        }),
    ),
    HsmPartitionPassword: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The password required to access the HSM partition.' }),
    ),
    HsmServerPublicCertificate: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The HSMs public certificate file. When using Cloud HSM, the file name is server.pem.',
        }),
    ),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateHsmConfigurationMessage = z.infer<typeof CreateHsmConfigurationMessageSchema>

export const CreateScheduledActionMessageSchema = z.object({
  ScheduledActionName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the scheduled action. The name must be unique within an account. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
  ),
  TargetAction: z.intersection(
    ScheduledActionTypeSchema,
    z
      .any()
      .meta({
        description:
          'A JSON format string of the Amazon Redshift API operation with input parameters. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
  ),
  Schedule: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The schedule in <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
      }),
  ),
  IamRole: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
  ),
  ScheduledActionDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The description of the scheduled action. ' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'The start time in UTC of the scheduled action. Before this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>.',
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
            'The end time in UTC of the scheduled action. After this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
    )
    .exactOptional(),
  Enable: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'If true, the schedule is enabled. If false, the scheduled action does not trigger. For more information about <code>state</code> of the scheduled action, see <a>ScheduledAction</a>. ',
        }),
    )
    .exactOptional(),
})

export type CreateScheduledActionMessage = z.infer<typeof CreateScheduledActionMessageSchema>

export const CreateSnapshotCopyGrantMessageSchema = z
  .object({
    SnapshotCopyGrantName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the snapshot copy grant. This name must be unique in the region for the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
        }),
    ),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the encrypted symmetric key to which to grant Amazon Redshift permission. If no key is specified, the default key is used.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
      .exactOptional(),
  })
  .meta({ description: 'The result of the <code>CreateSnapshotCopyGrant</code> action.' })

export type CreateSnapshotCopyGrantMessage = z.infer<typeof CreateSnapshotCopyGrantMessageSchema>

export const CreateSnapshotScheduleMessageSchema = z.object({
  ScheduleDefinitions: z
    .intersection(
      ScheduleDefinitionListSchema,
      z
        .any()
        .meta({
          description:
            'The definition of the snapshot schedule. The definition is made up of schedule expressions, for example "cron(30 12 *)" or "rate(12 hours)". ',
        }),
    )
    .exactOptional(),
  ScheduleIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a snapshot schedule. Only alphanumeric characters are allowed for the identifier.',
        }),
    )
    .exactOptional(),
  ScheduleDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The description of the snapshot schedule.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'An optional set of tags you can use to search for the schedule.' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(BooleanOptionalSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  NextInvocations: z
    .intersection(IntegerOptionalSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type CreateSnapshotScheduleMessage = z.infer<typeof CreateSnapshotScheduleMessageSchema>

export const CreateTagsMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) to which you want to add the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'One or more name/value pairs to add as tags to the specified resource. Each tag name is passed in with the parameter <code>Key</code> and the corresponding value is passed in with the parameter <code>Value</code>. The <code>Key</code> and <code>Value</code> parameters are separated by a comma (,). Separate multiple tags with a space. For example, <code>--tags "Key"="owner","Value"="admin" "Key"="environment","Value"="test" "Key"="version","Value"="1.0"</code>. ',
        }),
    ),
  })
  .meta({ description: 'Contains the output from the <code>CreateTags</code> action. ' })

export type CreateTagsMessage = z.infer<typeof CreateTagsMessageSchema>

export const CreateUsageLimitMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The identifier of the cluster that you want to limit usage.' }),
  ),
  FeatureType: z.intersection(
    UsageLimitFeatureTypeSchema,
    z.any().meta({ description: 'The Amazon Redshift feature that you want to limit.' }),
  ),
  LimitType: z.intersection(
    UsageLimitLimitTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of limit. Depending on the feature type, this can be based on a time duration or data size. If <code>FeatureType</code> is <code>spectrum</code>, then <code>LimitType</code> must be <code>data-scanned</code>. If <code>FeatureType</code> is <code>concurrency-scaling</code>, then <code>LimitType</code> must be <code>time</code>. If <code>FeatureType</code> is <code>cross-region-datasharing</code>, then <code>LimitType</code> must be <code>data-scanned</code>. ',
      }),
  ),
  Amount: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB). The value must be a positive number. ',
      }),
  ),
  Period: z
    .intersection(
      UsageLimitPeriodSchema,
      z
        .any()
        .meta({
          description:
            'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
        }),
    )
    .exactOptional(),
  BreachAction: z
    .intersection(
      UsageLimitBreachActionSchema,
      z
        .any()
        .meta({
          description:
            'The action that Amazon Redshift takes when the limit is reached. The default is log. For more information about this parameter, see <a>UsageLimit</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'A list of tag instances.' }))
    .exactOptional(),
})

export type CreateUsageLimitMessage = z.infer<typeof CreateUsageLimitMessageSchema>

export const DataShareStatusForConsumerSchema = z.enum(['ACTIVE', 'AVAILABLE'])

export type DataShareStatusForConsumer = z.infer<typeof DataShareStatusForConsumerSchema>

export const DataShareStatusForProducerSchema = z.enum([
  'ACTIVE',
  'AUTHORIZED',
  'PENDING_AUTHORIZATION',
  'DEAUTHORIZED',
  'REJECTED',
])

export type DataShareStatusForProducer = z.infer<typeof DataShareStatusForProducerSchema>

export const DbGroupListSchema = z.array(z.intersection(StringSchema, z.any()))

export type DbGroupList = z.infer<typeof DbGroupListSchema>

export const DeauthorizeDataShareMessageSchema = z.object({
  DataShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the datashare to remove authorization from.',
      }),
  ),
  ConsumerIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the data consumer that is to have authorization removed from the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      }),
  ),
})

export type DeauthorizeDataShareMessage = z.infer<typeof DeauthorizeDataShareMessageSchema>

export const DeleteAuthenticationProfileMessageSchema = z.object({
  AuthenticationProfileName: z.intersection(
    AuthenticationProfileNameStringSchema,
    z.any().meta({ description: 'The name of the authentication profile to delete.' }),
  ),
})

export type DeleteAuthenticationProfileMessage = z.infer<
  typeof DeleteAuthenticationProfileMessageSchema
>

export const DeleteClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must contain lowercase characters.</p> </li> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    SkipFinalClusterSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether a final snapshot of the cluster is created before Amazon Redshift deletes the cluster. If <code>true</code>, a final cluster snapshot is not created. If <code>false</code>, a final cluster snapshot is created before the cluster is deleted. </p> <note> <p>The <i>FinalClusterSnapshotIdentifier</i> parameter must be specified if <i>SkipFinalClusterSnapshot</i> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    FinalClusterSnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the final snapshot that is to be created immediately before deleting the cluster. If this parameter is provided, <i>SkipFinalClusterSnapshot</i> must be <code>false</code>. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FinalClusterSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DeleteClusterMessage = z.infer<typeof DeleteClusterMessageSchema>

export const DeleteClusterParameterGroupMessageSchema = z
  .object({
    ParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the parameter group to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>Cannot delete a default cluster parameter group.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteClusterParameterGroupMessage = z.infer<
  typeof DeleteClusterParameterGroupMessageSchema
>

export const DeleteClusterSecurityGroupMessageSchema = z
  .object({
    ClusterSecurityGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster security group to be deleted.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteClusterSecurityGroupMessage = z.infer<
  typeof DeleteClusterSecurityGroupMessageSchema
>

export const DeleteClusterSubnetGroupMessageSchema = z
  .object({
    ClusterSubnetGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster subnet group name to be deleted.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteClusterSubnetGroupMessage = z.infer<typeof DeleteClusterSubnetGroupMessageSchema>

export const DeleteEndpointAccessMessageSchema = z.object({
  EndpointName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Redshift-managed VPC endpoint to delete.' }),
  ),
})

export type DeleteEndpointAccessMessage = z.infer<typeof DeleteEndpointAccessMessageSchema>

export const DeleteEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon Redshift event notification subscription to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteEventSubscriptionMessage = z.infer<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteHsmClientCertificateMessageSchema = z
  .object({
    HsmClientCertificateIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the HSM client certificate to be deleted.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteHsmClientCertificateMessage = z.infer<
  typeof DeleteHsmClientCertificateMessageSchema
>

export const DeleteHsmConfigurationMessageSchema = z
  .object({
    HsmConfigurationIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the Amazon Redshift HSM configuration to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteHsmConfigurationMessage = z.infer<typeof DeleteHsmConfigurationMessageSchema>

export const DeleteScheduledActionMessageSchema = z.object({
  ScheduledActionName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the scheduled action to delete. ' }),
  ),
})

export type DeleteScheduledActionMessage = z.infer<typeof DeleteScheduledActionMessageSchema>

export const DeleteSnapshotCopyGrantMessageSchema = z
  .object({
    SnapshotCopyGrantName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the snapshot copy grant to delete.' }),
    ),
  })
  .meta({ description: 'The result of the <code>DeleteSnapshotCopyGrant</code> action.' })

export type DeleteSnapshotCopyGrantMessage = z.infer<typeof DeleteSnapshotCopyGrantMessageSchema>

export const DeleteSnapshotScheduleMessageSchema = z.object({
  ScheduleIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A unique identifier of the snapshot schedule to delete.' }),
  ),
})

export type DeleteSnapshotScheduleMessage = z.infer<typeof DeleteSnapshotScheduleMessageSchema>

export const TagKeyListSchema = z.array(z.intersection(StringSchema, z.any()))

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const DeleteTagsMessageSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) from which you want to remove the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The tag key that you want to delete.' }),
    ),
  })
  .meta({ description: 'Contains the output from the <code>DeleteTags</code> action. ' })

export type DeleteTagsMessage = z.infer<typeof DeleteTagsMessageSchema>

export const DeleteUsageLimitMessageSchema = z.object({
  UsageLimitId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The identifier of the usage limit to delete.' }),
  ),
})

export type DeleteUsageLimitMessage = z.infer<typeof DeleteUsageLimitMessageSchema>

export const DescribeAccountAttributesMessageSchema = z.object({
  AttributeNames: z
    .intersection(
      AttributeNameListSchema,
      z.any().meta({ description: 'A list of attribute names.' }),
    )
    .exactOptional(),
})

export type DescribeAccountAttributesMessage = z.infer<
  typeof DescribeAccountAttributesMessageSchema
>

export const DescribeAuthenticationProfilesMessageSchema = z.object({
  AuthenticationProfileName: z
    .intersection(
      AuthenticationProfileNameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the authentication profile to describe. If not specified then all authentication profiles owned by the account are listed.',
        }),
    )
    .exactOptional(),
})

export type DescribeAuthenticationProfilesMessage = z.infer<
  typeof DescribeAuthenticationProfilesMessageSchema
>

export const DescribeClusterDbRevisionsMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a cluster whose <code>ClusterDbRevisions</code> you are requesting. This parameter is case sensitive. All clusters defined for an account are returned by default.',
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
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified MaxRecords value, a value is returned in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Default: 100</p> <p>Constraints: minimum 20, maximum 100.</p>',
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
            '<p>An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>DescribeClusterDbRevisions</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <code>ClusterIdentifier</code> parameter, or the <code>marker</code> parameter, but not both.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeClusterDbRevisionsMessage = z.infer<
  typeof DescribeClusterDbRevisionsMessageSchema
>

export const TagValueListSchema = z.array(z.intersection(StringSchema, z.any()))

export type TagValueList = z.infer<typeof TagValueListSchema>

export const DescribeClusterParameterGroupsMessageSchema = z
  .object({
    ParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of a specific parameter group for which to return details. By default, details about all parameter groups and the default parameter group are returned.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameterGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching cluster parameter groups that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching cluster parameter groups that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterParameterGroupsMessage = z.infer<
  typeof DescribeClusterParameterGroupsMessageSchema
>

export const DescribeClusterParametersMessageSchema = z
  .object({
    ParameterGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of a cluster parameter group for which to return details.',
        }),
    ),
    Source: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter types to return. Specify <code>user</code> to show parameters that are different form the default. Similarly, specify <code>engine-default</code> to show parameters that are the same as the default parameter group. </p> <p>Default: All parameter types returned.</p> <p>Valid Values: <code>user</code> | <code>engine-default</code> </p>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterParametersMessage = z.infer<
  typeof DescribeClusterParametersMessageSchema
>

export const DescribeClusterSecurityGroupsMessageSchema = z
  .object({
    ClusterSecurityGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a cluster security group for which you are requesting details. You must specify either the <b>Marker</b> parameter or a <b>ClusterSecurityGroupName</b> parameter, but not both. </p> <p> Example: <code>securitygroup1</code> </p>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSecurityGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You must specify either the <b>ClusterSecurityGroupName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching cluster security groups that are associated with the specified key or keys. For example, suppose that you have security groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching cluster security groups that are associated with the specified tag value or values. For example, suppose that you have security groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterSecurityGroupsMessage = z.infer<
  typeof DescribeClusterSecurityGroupsMessageSchema
>

export const SnapshotSortingEntityListSchema = z.array(
  z.intersection(SnapshotSortingEntitySchema, z.any()),
)

export type SnapshotSortingEntityList = z.infer<typeof SnapshotSortingEntityListSchema>

export const DescribeClusterSnapshotsMessageSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the cluster which generated the requested snapshots.',
          }),
      )
      .exactOptional(),
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The snapshot identifier of the snapshot about which to return information.',
          }),
      )
      .exactOptional(),
    SnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe cluster snapshots.',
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
              '<p>The type of snapshots for which you are requesting information. By default, snapshots of all types are returned.</p> <p>Valid Values: <code>automated</code> | <code>manual</code> </p>',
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
              '<p>A value that requests only snapshots created at or after the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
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
              '<p>A time value that requests only snapshots created at or before the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 500.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSnapshots</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    OwnerAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account used to create or copy the snapshot. Use this field to filter the results to snapshots owned by a particular account. To describe snapshots you own, either specify your Amazon Web Services account, or do not specify the parameter.',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching cluster snapshots that are associated with the specified key or keys. For example, suppose that you have snapshots that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching cluster snapshots that are associated with the specified tag value or values. For example, suppose that you have snapshots that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
    ClusterExists: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates whether to return snapshots only for an existing cluster. You can perform table-level restore only by using a snapshot of an existing cluster, that is, a cluster that has not been deleted. Values for this parameter work as follows: </p> <ul> <li> <p>If <code>ClusterExists</code> is set to <code>true</code>, <code>ClusterIdentifier</code> is required.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> isn't specified, all snapshots associated with deleted clusters (orphaned snapshots) are returned. </p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for a deleted cluster, snapshots associated with that cluster are returned.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for an existing cluster, no snapshots are returned. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SortingEntities: z
      .intersection(SnapshotSortingEntityListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterSnapshotsMessage = z.infer<typeof DescribeClusterSnapshotsMessageSchema>

export const DescribeClusterSubnetGroupsMessageSchema = z
  .object({
    ClusterSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the cluster subnet group for which information is requested.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSubnetGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching cluster subnet groups that are associated with the specified key or keys. For example, suppose that you have subnet groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching cluster subnet groups that are associated with the specified tag value or values. For example, suppose that you have subnet groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterSubnetGroupsMessage = z.infer<
  typeof DescribeClusterSubnetGroupsMessageSchema
>

export const DescribeClusterTracksMessageSchema = z.object({
  MaintenanceTrackName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the maintenance track. ' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description: 'An integer value for the maximum number of maintenance tracks to return.',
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
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeClusterTracks</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeClusterTracksMessage = z.infer<typeof DescribeClusterTracksMessageSchema>

export const DescribeClusterVersionsMessageSchema = z
  .object({
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The specific cluster version to return.</p> <p>Example: <code>1.0</code> </p>',
          }),
      )
      .exactOptional(),
    ClusterParameterGroupFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a specific cluster parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterVersions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClusterVersionsMessage = z.infer<typeof DescribeClusterVersionsMessageSchema>

export const DescribeClustersMessageSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of a cluster whose properties you are requesting. This parameter is case sensitive.</p> <p>The default is that all clusters defined for an account are returned.</p>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>ClusterIdentifier</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching clusters that are associated with the specified key or keys. For example, suppose that you have clusters that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching clusters that are associated with the specified tag value or values. For example, suppose that you have clusters that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeClustersMessage = z.infer<typeof DescribeClustersMessageSchema>

export const DescribeDataSharesForConsumerMessageSchema = z.object({
  ConsumerArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the consumer that returns in the list of datashares.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      DataShareStatusForConsumerSchema,
      z
        .any()
        .meta({
          description:
            'An identifier giving the status of a datashare in the consumer cluster. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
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
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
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
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesForConsumerMessage = z.infer<
  typeof DescribeDataSharesForConsumerMessageSchema
>

export const DescribeDataSharesForProducerMessageSchema = z.object({
  ProducerArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the producer that returns in the list of datashares.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      DataShareStatusForProducerSchema,
      z
        .any()
        .meta({
          description:
            'An identifier giving the status of a datashare in the producer. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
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
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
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
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesForProducerMessage = z.infer<
  typeof DescribeDataSharesForProducerMessageSchema
>

export const DescribeDataSharesMessageSchema = z.object({
  DataShareArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the datashare to describe details of.' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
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
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
})

export type DescribeDataSharesMessage = z.infer<typeof DescribeDataSharesMessageSchema>

export const DescribeDefaultClusterParametersMessageSchema = z
  .object({
    ParameterGroupFamily: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster parameter group family.' }),
    ),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDefaultClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeDefaultClusterParametersMessage = z.infer<
  typeof DescribeDefaultClusterParametersMessageSchema
>

export const DescribeEndpointAccessMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The cluster identifier associated with the described endpoint.' }),
    )
    .exactOptional(),
  ResourceOwner: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services account ID of the owner of the cluster.' }),
    )
    .exactOptional(),
  EndpointName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the endpoint to be described.' }),
    )
    .exactOptional(),
  VpcId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The virtual private cloud (VPC) identifier with access to the cluster.',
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
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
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
            'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointAccessMessage = z.infer<typeof DescribeEndpointAccessMessageSchema>

export const DescribeEndpointAuthorizationMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster identifier of the cluster to access.' }),
    )
    .exactOptional(),
  Account: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID of either the cluster owner (grantor) or grantee. If <code>Grantee</code> parameter is true, then the <code>Account</code> value is of the grantor.',
        }),
    )
    .exactOptional(),
  Grantee: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            "Indicates whether to check authorization from a grantor or grantee point of view. If true, Amazon Redshift returns endpoint authorizations that you've been granted. If false (default), checks authorization from a grantor point of view.",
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
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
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
            'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointAuthorizationMessage = z.infer<
  typeof DescribeEndpointAuthorizationMessageSchema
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
              '<p>The source type, such as cluster or parameter group, to which the described event categories apply.</p> <p>Valid values: cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, and scheduled-action.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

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
              'The name of the Amazon Redshift event notification subscription to be described.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a DescribeEventSubscriptions request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching event notification subscriptions that are associated with the specified key or keys. For example, suppose that you have subscriptions that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching event notification subscriptions that are associated with the specified tag value or values. For example, suppose that you have subscriptions that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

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
              '<p>The identifier of the event source for which events will be returned. If this parameter is not specified, then all sources are included in the response.</p> <p>Constraints:</p> <p>If <i>SourceIdentifier</i> is supplied, <i>SourceType</i> must also be provided.</p> <ul> <li> <p>Specify a cluster identifier when <i>SourceType</i> is <code>cluster</code>.</p> </li> <li> <p>Specify a cluster security group name when <i>SourceType</i> is <code>cluster-security-group</code>.</p> </li> <li> <p>Specify a cluster parameter group name when <i>SourceType</i> is <code>cluster-parameter-group</code>.</p> </li> <li> <p>Specify a cluster snapshot identifier when <i>SourceType</i> is <code>cluster-snapshot</code>.</p> </li> </ul>',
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
              '<p>The event source to retrieve events for. If no value is specified, all events are returned.</p> <p>Constraints:</p> <p>If <i>SourceType</i> is supplied, <i>SourceIdentifier</i> must also be provided.</p> <ul> <li> <p>Specify <code>cluster</code> when <i>SourceIdentifier</i> is a cluster identifier.</p> </li> <li> <p>Specify <code>cluster-security-group</code> when <i>SourceIdentifier</i> is a cluster security group name.</p> </li> <li> <p>Specify <code>cluster-parameter-group</code> when <i>SourceIdentifier</i> is a cluster parameter group name.</p> </li> <li> <p>Specify <code>cluster-snapshot</code> when <i>SourceIdentifier</i> is a cluster snapshot identifier.</p> </li> </ul>',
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
              '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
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
              '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of minutes prior to the time of the request for which to retrieve events. For example, if the request is sent at 18:00 and you specify a duration of 60, then only events which have occurred after 17:00 will be returned.</p> <p>Default: <code>60</code> </p>',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeEvents</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const DescribeHsmClientCertificatesMessageSchema = z
  .object({
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a specific HSM client certificate for which you want information. If no identifier is specified, information is returned for all HSM client certificates owned by your Amazon Web Services account.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmClientCertificates</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching HSM client certificates that are associated with the specified key or keys. For example, suppose that you have HSM client certificates that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching HSM client certificates that are associated with the specified tag value or values. For example, suppose that you have HSM client certificates that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeHsmClientCertificatesMessage = z.infer<
  typeof DescribeHsmClientCertificatesMessageSchema
>

export const DescribeHsmConfigurationsMessageSchema = z
  .object({
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a specific Amazon Redshift HSM configuration to be described. If no identifier is specified, information is returned for all HSM configurations owned by your Amazon Web Services account.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmConfigurations</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching HSM configurations that are associated with the specified key or keys. For example, suppose that you have HSM configurations that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching HSM configurations that are associated with the specified tag value or values. For example, suppose that you have HSM configurations that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeHsmConfigurationsMessage = z.infer<
  typeof DescribeHsmConfigurationsMessageSchema
>

export const DescribeLoggingStatusMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster from which to get the logging status.</p> <p>Example: <code>examplecluster</code> </p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DescribeLoggingStatusMessage = z.infer<typeof DescribeLoggingStatusMessageSchema>

export const NodeConfigurationOptionsFilterListSchema = z.array(
  z.intersection(NodeConfigurationOptionsFilterSchema, z.any()),
)

export type NodeConfigurationOptionsFilterList = z.infer<
  typeof NodeConfigurationOptionsFilterListSchema
>

export const DescribeNodeConfigurationOptionsMessageSchema = z.object({
  ActionType: z.intersection(
    ActionTypeSchema,
    z
      .any()
      .meta({
        description:
          'The action type to evaluate for possible node configurations. Specify "restore-cluster" to get configuration combinations based on an existing snapshot. Specify "recommend-node-config" to get configuration recommendations based on an existing cluster or snapshot. Specify "resize-cluster" to get configuration combinations for elastic resize based on an existing cluster. ',
      }),
  ),
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the cluster to evaluate for possible node configurations.',
        }),
    )
    .exactOptional(),
  SnapshotIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the snapshot to evaluate for possible node configurations.',
        }),
    )
    .exactOptional(),
  SnapshotArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe node configuration.',
        }),
    )
    .exactOptional(),
  OwnerAccount: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      NodeConfigurationOptionsFilterListSchema,
      z
        .any()
        .meta({ description: 'A set of name, operator, and value items to filter the results.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeNodeConfigurationOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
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
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>500</code> </p> <p>Constraints: minimum 100, maximum 500.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeNodeConfigurationOptionsMessage = z.infer<
  typeof DescribeNodeConfigurationOptionsMessageSchema
>

export const DescribeOrderableClusterOptionsMessageSchema = z
  .object({
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version filter value. Specify this parameter to show only the available offerings matching the specified version.</p> <p>Default: All versions.</p> <p>Constraints: Must be one of the version returned from <a>DescribeClusterVersions</a>.</p>',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The node type filter value. Specify this parameter to show only the available offerings matching the specified node type.',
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
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeOrderableClusterOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeOrderableClusterOptionsMessage = z.infer<
  typeof DescribeOrderableClusterOptionsMessageSchema
>

export const PartnerIntegrationAccountIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .length(12)

export type PartnerIntegrationAccountId = z.infer<typeof PartnerIntegrationAccountIdSchema>

export const PartnerIntegrationClusterIdentifierSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-]+$/)
  .max(63)

export type PartnerIntegrationClusterIdentifier = z.infer<
  typeof PartnerIntegrationClusterIdentifierSchema
>

export const DescribePartnersInputMessageSchema = z.object({
  AccountId: z.intersection(
    PartnerIntegrationAccountIdSchema,
    z.any().meta({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
  ),
  ClusterIdentifier: z.intersection(
    PartnerIntegrationClusterIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The cluster identifier of the cluster whose partner integration is being described.',
      }),
  ),
  DatabaseName: z
    .intersection(
      PartnerIntegrationDatabaseNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database whose partner integration is being described. If database name is not specified, then all databases in the cluster are described.',
        }),
    )
    .exactOptional(),
  PartnerName: z
    .intersection(
      PartnerIntegrationPartnerNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the partner that is being described. If partner name is not specified, then all partner integrations are described.',
        }),
    )
    .exactOptional(),
})

export type DescribePartnersInputMessage = z.infer<typeof DescribePartnersInputMessageSchema>

export const DescribeReservedNodeExchangeStatusInputMessageSchema = z.object({
  ReservedNodeId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the source reserved node in a reserved-node exchange request.',
        }),
    )
    .exactOptional(),
  ReservedNodeExchangeRequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the reserved-node exchange request.' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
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
            'An optional pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeReservedNodeExchangeStatusInputMessage = z.infer<
  typeof DescribeReservedNodeExchangeStatusInputMessageSchema
>

export const DescribeReservedNodeOfferingsMessageSchema = z
  .object({
    ReservedNodeOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the offering.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodeOfferings</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReservedNodeOfferingsMessage = z.infer<
  typeof DescribeReservedNodeOfferingsMessageSchema
>

export const DescribeReservedNodesMessageSchema = z
  .object({
    ReservedNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifier for the node reservation.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodes</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReservedNodesMessage = z.infer<typeof DescribeReservedNodesMessageSchema>

export const DescribeResizeMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of a cluster whose resize progress you are requesting. This parameter is case-sensitive.</p> <p>By default, resize operations for all clusters defined for an Amazon Web Services account are returned.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DescribeResizeMessage = z.infer<typeof DescribeResizeMessageSchema>

export const ScheduledActionTypeValuesSchema = z.enum([
  'ResizeCluster',
  'PauseCluster',
  'ResumeCluster',
])

export type ScheduledActionTypeValues = z.infer<typeof ScheduledActionTypeValuesSchema>

export const ScheduledActionFilterListSchema = z.array(
  z.intersection(ScheduledActionFilterSchema, z.any()),
)

export type ScheduledActionFilterList = z.infer<typeof ScheduledActionFilterListSchema>

export const DescribeScheduledActionsMessageSchema = z.object({
  ScheduledActionName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the scheduled action to retrieve. ' }),
    )
    .exactOptional(),
  TargetActionType: z
    .intersection(
      ScheduledActionTypeValuesSchema,
      z.any().meta({ description: 'The type of the scheduled actions to retrieve. ' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'The start time in UTC of the scheduled actions to retrieve. Only active scheduled actions that have invocations after this time are retrieved.',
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
            'The end time in UTC of the scheduled action to retrieve. Only active scheduled actions that have invocations before this time are retrieved.',
        }),
    )
    .exactOptional(),
  Active: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'If true, retrieve only active scheduled actions. If false, retrieve only disabled scheduled actions. ',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      ScheduledActionFilterListSchema,
      z.any().meta({ description: 'List of scheduled action filters. ' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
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
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeScheduledActionsMessage = z.infer<typeof DescribeScheduledActionsMessageSchema>

export const DescribeSnapshotCopyGrantsMessageSchema = z
  .object({
    SnapshotCopyGrantName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the snapshot copy grant.' }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
              '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of the <code>DescribeSnapshotCopyGrants</code> action.' })

export type DescribeSnapshotCopyGrantsMessage = z.infer<
  typeof DescribeSnapshotCopyGrantsMessageSchema
>

export const DescribeSnapshotSchedulesMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the cluster whose snapshot schedules you want to view.',
        }),
    )
    .exactOptional(),
  ScheduleIdentifier: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for a snapshot schedule.' }),
    )
    .exactOptional(),
  TagKeys: z
    .intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The key value for a snapshot schedule tag.' }),
    )
    .exactOptional(),
  TagValues: z
    .intersection(
      TagValueListSchema,
      z
        .any()
        .meta({ description: 'The value corresponding to the key of the snapshot schedule tag.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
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
            'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value.',
        }),
    )
    .exactOptional(),
})

export type DescribeSnapshotSchedulesMessage = z.infer<
  typeof DescribeSnapshotSchedulesMessageSchema
>

export const DescribeTableRestoreStatusMessageSchema = z
  .object({
    ClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Redshift cluster that the table is being restored to.',
          }),
      )
      .exactOptional(),
    TableRestoreRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the table restore request to return status for. If you don't specify a <code>TableRestoreRequestId</code> value, then <code>DescribeTableRestoreStatus</code> returns the status of all in-progress table restore requests.",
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
              'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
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
              'An optional pagination token provided by a previous <code>DescribeTableRestoreStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeTableRestoreStatusMessage = z.infer<
  typeof DescribeTableRestoreStatusMessageSchema
>

export const DescribeTagsMessageSchema = z
  .object({
    ResourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for which you want to describe the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of resource with which you want to view tags. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> <li> <p>Snapshot copy grant</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Specifying Policy Elements: Actions, Effects, Resources, and Principals</a> in the Amazon Redshift Cluster Management Guide. </p>',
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
              'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value. ',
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
              'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request. ',
          }),
      )
      .exactOptional(),
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
          }),
      )
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeTagsMessage = z.infer<typeof DescribeTagsMessageSchema>

export const DescribeUsageLimitsMessageSchema = z.object({
  UsageLimitId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the usage limit to describe.' }),
    )
    .exactOptional(),
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the cluster for which you want to describe usage limits.',
        }),
    )
    .exactOptional(),
  FeatureType: z
    .intersection(
      UsageLimitFeatureTypeSchema,
      z
        .any()
        .meta({ description: 'The feature type for which you want to describe usage limits.' }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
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
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeUsageLimits</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
    )
    .exactOptional(),
  TagKeys: z
    .intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            'A tag key or keys for which you want to return all matching usage limit objects that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the usage limit objects have either or both of these tag keys associated with them.',
        }),
    )
    .exactOptional(),
  TagValues: z
    .intersection(
      TagValueListSchema,
      z
        .any()
        .meta({
          description:
            'A tag value or values for which you want to return all matching usage limit objects that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the usage limit objects that have either or both of these tag values associated with them.',
        }),
    )
    .exactOptional(),
})

export type DescribeUsageLimitsMessage = z.infer<typeof DescribeUsageLimitsMessageSchema>

export const DisableLoggingMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster on which logging is to be stopped.</p> <p>Example: <code>examplecluster</code> </p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DisableLoggingMessage = z.infer<typeof DisableLoggingMessageSchema>

export const DisableSnapshotCopyMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the source cluster that you want to disable copying of snapshots to a destination region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DisableSnapshotCopyMessage = z.infer<typeof DisableSnapshotCopyMessageSchema>

export const DisassociateDataShareConsumerMessageSchema = z.object({
  DataShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the datashare to remove association for. ',
      }),
  ),
  DisassociateEntireAccount: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies whether association for the datashare is removed from the entire account.',
        }),
    )
    .exactOptional(),
  ConsumerArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the consumer that association for the datashare is removed from.',
        }),
    )
    .exactOptional(),
  ConsumerRegion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'From a datashare consumer account, removes association of a datashare from all the existing and future namespaces in the specified Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type DisassociateDataShareConsumerMessage = z.infer<
  typeof DisassociateDataShareConsumerMessageSchema
>

export const EnableLoggingMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster on which logging is to be started.</p> <p>Example: <code>examplecluster</code> </p>',
        }),
    ),
    BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of an existing S3 bucket where the log files are to be stored.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same region as the cluster</p> </li> <li> <p>The cluster must have read bucket and put object permissions</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The prefix applied to the log file names.</p> <p>Constraints:</p> <ul> <li> <p>Cannot exceed 512 characters</p> </li> <li> <p>Cannot contain spaces( ), double quotes ("), single quotes (\'), a backslash (\\), or control characters. The hexadecimal codes for invalid characters are: </p> <ul> <li> <p>x00 to x20</p> </li> <li> <p>x22</p> </li> <li> <p>x27</p> </li> <li> <p>x5c</p> </li> <li> <p>x7f or larger</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    LogDestinationType: z
      .intersection(
        LogDestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
          }),
      )
      .exactOptional(),
    LogExports: z
      .intersection(
        LogTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type EnableLoggingMessage = z.infer<typeof EnableLoggingMessageSchema>

export const EnableSnapshotCopyMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the source cluster to copy snapshots from.</p> <p>Constraints: Must be the valid name of an existing cluster that does not already have cross-region snapshot copy enabled.</p>',
        }),
    ),
    DestinationRegion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The destination Amazon Web Services Region that you want to copy snapshots to.</p> <p>Constraints: Must be the name of a valid Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region">Regions and Endpoints</a> in the Amazon Web Services General Reference. </p>',
        }),
    ),
    RetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days to retain automated snapshots in the destination region after they are copied from the source region.</p> <p>Default: 7.</p> <p>Constraints: Must be at least 1 and no more than 35.</p>',
          }),
      )
      .exactOptional(),
    SnapshotCopyGrantName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the snapshot copy grant to use when snapshots of an Amazon Web Services KMS-encrypted cluster are copied to the destination region.',
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days to retain newly copied snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type EnableSnapshotCopyMessage = z.infer<typeof EnableSnapshotCopyMessageSchema>

export const GetClusterCredentialsMessageSchema = z
  .object({
    DbUser: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of a database user. If a user name matching <code>DbUser</code> exists in the database, the temporary user credentials have the same permissions as the existing user. If <code>DbUser</code> doesn\'t exist in the database and <code>Autocreate</code> is <code>True</code>, a new user is created using the value for <code>DbUser</code> with PUBLIC permissions. If a database user matching the value for <code>DbUser</code> doesn\'t exist and <code>Autocreate</code> is <code>False</code>, then the command succeeds but the connection attempt will fail because the user doesn\'t exist in the database.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">CREATE USER</a> in the Amazon Redshift Database Developer Guide. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
        }),
    ),
    DbName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a database that <code>DbUser</code> is authorized to log on to. If <code>DbName</code> is not specified, <code>DbUser</code> can log on to any existing database.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the cluster that contains the database for which you are requesting credentials. This parameter is case sensitive.',
        }),
    ),
    DurationSeconds: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of seconds until the returned temporary password expires.</p> <p>Constraint: minimum 900, maximum 3600.</p> <p>Default: 900</p>',
          }),
      )
      .exactOptional(),
    AutoCreate: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Create a database user with the name specified for the user named in <code>DbUser</code> if one does not exist.',
          }),
      )
      .exactOptional(),
    DbGroups: z
      .intersection(
        DbGroupListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the names of existing database groups that the user named in <code>DbUser</code> will join for the current session, in addition to any group memberships for an existing user. If not specified, a new user is added only to PUBLIC.</p> <p>Database group name constraints</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request parameters to get cluster credentials.' })

export type GetClusterCredentialsMessage = z.infer<typeof GetClusterCredentialsMessageSchema>

export const GetClusterCredentialsWithIAMMessageSchema = z.object({
  DbName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database for which you are requesting credentials. If the database name is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. If the database name is not specified, access to all databases is allowed.',
        }),
    )
    .exactOptional(),
  ClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the cluster that contains the database for which you are requesting credentials. ',
      }),
  ),
  DurationSeconds: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of seconds until the returned temporary password expires.</p> <p>Range: 900-3600. Default: 900.</p>',
        }),
    )
    .exactOptional(),
})

export type GetClusterCredentialsWithIAMMessage = z.infer<
  typeof GetClusterCredentialsWithIAMMessageSchema
>

export const ReservedNodeExchangeActionTypeSchema = z.enum(['restore-cluster', 'resize-cluster'])

export type ReservedNodeExchangeActionType = z.infer<typeof ReservedNodeExchangeActionTypeSchema>

export const GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = z.object({
  ActionType: z.intersection(
    ReservedNodeExchangeActionTypeSchema,
    z
      .any()
      .meta({
        description:
          'The action type of the reserved-node configuration. The action type can be an exchange initiated from either a snapshot or a resize.',
      }),
  ),
  ClusterIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the cluster that is the source for a reserved-node exchange.',
        }),
    )
    .exactOptional(),
  SnapshotIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the snapshot that is the source for the reserved-node exchange.',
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
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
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
            'An optional pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
    )
    .exactOptional(),
})

export type GetReservedNodeExchangeConfigurationOptionsInputMessage = z.infer<
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessageSchema
>

export const GetReservedNodeExchangeOfferingsInputMessageSchema = z
  .object({
    ReservedNodeId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A string representing the node identifier for the DC1 Reserved Node to be exchanged.',
        }),
    ),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'An integer setting the maximum number of ReservedNodeOfferings to retrieve.',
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
              'A value that indicates the starting point for the next set of ReservedNodeOfferings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type GetReservedNodeExchangeOfferingsInputMessage = z.infer<
  typeof GetReservedNodeExchangeOfferingsInputMessageSchema
>

export const ModifyAquaInputMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The identifier of the cluster to be modified.' }),
  ),
  AquaConfigurationStatus: z
    .intersection(
      AquaConfigurationStatusSchema,
      z
        .any()
        .meta({
          description:
            'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
    )
    .exactOptional(),
})

export type ModifyAquaInputMessage = z.infer<typeof ModifyAquaInputMessageSchema>

export const ModifyAuthenticationProfileMessageSchema = z.object({
  AuthenticationProfileName: z.intersection(
    AuthenticationProfileNameStringSchema,
    z.any().meta({ description: 'The name of the authentication profile to replace.' }),
  ),
  AuthenticationProfileContent: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The new content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      }),
  ),
})

export type ModifyAuthenticationProfileMessage = z.infer<
  typeof ModifyAuthenticationProfileMessageSchema
>

export const ModifyClusterDbRevisionMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier of a cluster whose database revision you want to modify. </p> <p>Example: <code>examplecluster</code> </p>',
      }),
  ),
  RevisionTarget: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the database revision. You can retrieve this value from the response to the <a>DescribeClusterDbRevisions</a> request.',
      }),
  ),
})

export type ModifyClusterDbRevisionMessage = z.infer<typeof ModifyClusterDbRevisionMessageSchema>

export const ModifyClusterIamRolesMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the cluster for which you want to associate or disassociate IAM roles.',
        }),
    ),
    AddIamRoles: z
      .intersection(
        IamRoleArnListSchema,
        z
          .any()
          .meta({
            description:
              'Zero or more IAM roles to associate with the cluster. The roles must be in their Amazon Resource Name (ARN) format. ',
          }),
      )
      .exactOptional(),
    RemoveIamRoles: z
      .intersection(
        IamRoleArnListSchema,
        z
          .any()
          .meta({
            description: 'Zero or more IAM roles in ARN format to disassociate from the cluster. ',
          }),
      )
      .exactOptional(),
    DefaultIamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyClusterIamRolesMessage = z.infer<typeof ModifyClusterIamRolesMessageSchema>

export const ModifyClusterMaintenanceMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A unique identifier for the cluster.' }),
  ),
  DeferMaintenance: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description: 'A boolean indicating whether to enable the deferred maintenance window. ',
        }),
    )
    .exactOptional(),
  DeferMaintenanceIdentifier: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the deferred maintenance window.' }),
    )
    .exactOptional(),
  DeferMaintenanceStartTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description: 'A timestamp indicating the start time for the deferred maintenance window.',
        }),
    )
    .exactOptional(),
  DeferMaintenanceEndTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
        }),
    )
    .exactOptional(),
  DeferMaintenanceDuration: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
        }),
    )
    .exactOptional(),
})

export type ModifyClusterMaintenanceMessage = z.infer<typeof ModifyClusterMaintenanceMessageSchema>

export const ModifyClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the cluster to be modified.</p> <p>Example: <code>examplecluster</code> </p>',
        }),
    ),
    ClusterType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new cluster type.</p> <p>When you submit your cluster resize request, your existing cluster goes into a read-only mode. After Amazon Redshift provisions a new cluster based on your resize requirements, there will be outage for a period while the old cluster is deleted and your connection is switched to the new cluster. You can use <a>DescribeResize</a> to track the progress of the resize request. </p> <p>Valid Values: <code> multi-node | single-node </code> </p>',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new node type of the cluster. If you specify a new node type, you must also specify the number of nodes parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
          }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new number of nodes of the cluster. If you specify a new number of nodes, you must also specify the node type parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: Integer greater than <code>0</code>.</p>',
          }),
      )
      .exactOptional(),
    ClusterSecurityGroups: z
      .intersection(
        ClusterSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of cluster security groups to be authorized on this cluster. This change is asynchronously applied as soon as possible.</p> <p>Security groups currently associated with the cluster, and not in the list of groups to apply, will be revoked from the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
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
              'A list of virtual private cloud (VPC) security groups to be associated with the cluster. This change is asynchronously applied as soon as possible.',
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
              '<p>The new password for the cluster admin user. This change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response. </p> <note> <p>Operations never return the password, so this operation provides a way to regain access to the admin user for a cluster if the password is lost.</p> </note> <p>Default: Uses existing setting.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the cluster parameter group to apply to this cluster. This change is applied only after the cluster is rebooted. To reboot a cluster use <a>RebootCluster</a>. </p> <p>Default: Uses existing setting.</p> <p>Constraints: The cluster parameter group must be in the same parameter group family that matches the cluster version.</p>',
          }),
      )
      .exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>If you decrease the automated snapshot retention period from its current value, existing automated snapshots that fall outside of the new retention period will be immediately deleted.</p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: Uses existing setting.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default for number of days that a newly created manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. This value doesn't retroactively change the retention periods of existing manual snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>",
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
              '<p>The weekly time range (in UTC) during which system maintenance can occur, if necessary. If system maintenance is necessary during the window, it may result in an outage.</p> <p>This maintenance window change is made immediately. If the new maintenance window indicates the current time, there must be at least 120 minutes between the current time and end of the window in order to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi, for example <code>wed:07:30-wed:08:00</code>.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes.</p>',
          }),
      )
      .exactOptional(),
    ClusterVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new version number of the Amazon Redshift engine to upgrade to.</p> <p>For major version upgrades, if a non-default cluster parameter group is currently in use, a new cluster parameter group in the cluster parameter group family for the new version must be specified. The new cluster parameter group can be the default for that cluster parameter group family. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Example: <code>1.0</code> </p>',
          }),
      )
      .exactOptional(),
    AllowVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, major version upgrades will be applied automatically to the cluster during the maintenance window. </p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          }),
      )
      .exactOptional(),
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          }),
      )
      .exactOptional(),
    NewClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new identifier for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplecluster</code> </p>',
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
              'If <code>true</code>, the cluster can be accessed from a public network. Only clusters in VPCs can be set to be publicly available.',
          }),
      )
      .exactOptional(),
    ElasticIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the <code>PendingModifiedValues</code> for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.',
          }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the cluster is encrypted. If the value is encrypted (true) and you provide a value for the <code>KmsKeyId</code> parameter, we encrypt the cluster with the provided <code>KmsKeyId</code>. If you don't provide a <code>KmsKeyId</code>, we encrypt with the default key. </p> <p>If the value is not encrypted (false), then the cluster is decrypted. </p>",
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
              'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneRelocation: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.',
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
              'The option to initiate relocation for an Amazon Redshift cluster to the target Availability Zone.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The option to change the port of an Amazon Redshift cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyClusterMessage = z.infer<typeof ModifyClusterMessageSchema>

export const ModifyClusterParameterGroupMessageSchema = z
  .object({
    ParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the parameter group to be modified.' }),
    ),
    Parameters: z.intersection(
      ParametersListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.</p> <p>For each parameter to be modified, you must supply at least the parameter name and parameter value; other name-value pairs of the parameter are optional.</p> <p>For the workload management (WLM) configuration, you must supply all the name-value pairs in the wlm_json_configuration parameter.</p>',
        }),
    ),
  })
  .meta({ description: 'Describes a modify cluster parameter group operation. ' })

export type ModifyClusterParameterGroupMessage = z.infer<
  typeof ModifyClusterParameterGroupMessageSchema
>

export const ModifyClusterSnapshotMessageSchema = z.object({
  SnapshotIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The identifier of the snapshot whose setting you want to modify.' }),
  ),
  ManualSnapshotRetentionPeriod: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>If the manual snapshot falls outside of the new retention period, you can specify the force option to immediately delete the snapshot.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        }),
    )
    .exactOptional(),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean option to override an exception if the retention period has already passed.',
        }),
    )
    .exactOptional(),
})

export type ModifyClusterSnapshotMessage = z.infer<typeof ModifyClusterSnapshotMessageSchema>

export const ModifyClusterSnapshotScheduleMessageSchema = z.object({
  ClusterIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the cluster whose snapshot schedule you want to modify. ',
      }),
  ),
  ScheduleIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique alphanumeric identifier for the schedule that you want to associate with the cluster.',
        }),
    )
    .exactOptional(),
  DisassociateSchedule: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'A boolean to indicate whether to remove the assoiciation between the cluster and the schedule.',
        }),
    )
    .exactOptional(),
})

export type ModifyClusterSnapshotScheduleMessage = z.infer<
  typeof ModifyClusterSnapshotScheduleMessageSchema
>

export const ModifyClusterSubnetGroupMessageSchema = z
  .object({
    ClusterSubnetGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the subnet group to be modified.' }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A text description of the subnet group to be modified.' }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type ModifyClusterSubnetGroupMessage = z.infer<typeof ModifyClusterSubnetGroupMessageSchema>

export const ModifyEndpointAccessMessageSchema = z.object({
  EndpointName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The endpoint to be modified.' }),
  ),
  VpcSecurityGroupIds: z
    .intersection(
      VpcSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'The complete list of VPC security groups associated with the endpoint after the endpoint is modified.',
        }),
    )
    .exactOptional(),
})

export type ModifyEndpointAccessMessage = z.infer<typeof ModifyEndpointAccessMessageSchema>

export const ModifyEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the modified Amazon Redshift event notification subscription.',
        }),
    ),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the SNS topic to be used by the event notification subscription.',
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
              '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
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
              '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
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
              '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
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
              'A Boolean value indicating if the subscription is enabled. <code>true</code> indicates the subscription is enabled ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyEventSubscriptionMessage = z.infer<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyScheduledActionMessageSchema = z.object({
  ScheduledActionName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the scheduled action to modify. ' }),
  ),
  TargetAction: z
    .intersection(
      ScheduledActionTypeSchema,
      z
        .any()
        .meta({
          description:
            'A modified JSON format of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A modified schedule in either <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
        }),
    )
    .exactOptional(),
  IamRole: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A different IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>.',
        }),
    )
    .exactOptional(),
  ScheduledActionDescription: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A modified description of the scheduled action. ' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'A modified start time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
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
            'A modified end time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
    )
    .exactOptional(),
  Enable: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            'A modified enable flag of the scheduled action. If true, the scheduled action is active. If false, the scheduled action is disabled. ',
        }),
    )
    .exactOptional(),
})

export type ModifyScheduledActionMessage = z.infer<typeof ModifyScheduledActionMessageSchema>

export const ModifySnapshotCopyRetentionPeriodMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the cluster for which you want to change the retention period for either automated or manual snapshots that are copied to a destination Amazon Web Services Region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
        }),
    ),
    RetentionPeriod: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of days to retain automated snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region.</p> <p>By default, this only changes the retention period of copied automated snapshots. </p> <p>If you decrease the retention period for automated snapshots that are copied to a destination Amazon Web Services Region, Amazon Redshift deletes any existing automated snapshots that were copied to the destination Amazon Web Services Region and that fall outside of the new retention period.</p> <p>Constraints: Must be at least 1 and no more than 35 for automated snapshots. </p> <p>If you specify the <code>manual</code> option, only newly copied manual snapshots will have the new retention period. </p> <p>If you specify the value of -1 newly copied manual snapshots are retained indefinitely.</p> <p>Constraints: The number of days must be either -1 or an integer between 1 and 3,653 for manual snapshots.</p>',
        }),
    ),
    Manual: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifySnapshotCopyRetentionPeriodMessage = z.infer<
  typeof ModifySnapshotCopyRetentionPeriodMessageSchema
>

export const ModifySnapshotScheduleMessageSchema = z.object({
  ScheduleIdentifier: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A unique alphanumeric identifier of the schedule to modify.' }),
  ),
  ScheduleDefinitions: z.intersection(
    ScheduleDefinitionListSchema,
    z
      .any()
      .meta({
        description:
          'An updated list of schedule definitions. A schedule definition is made up of schedule expressions, for example, "cron(30 12 *)" or "rate(12 hours)".',
      }),
  ),
})

export type ModifySnapshotScheduleMessage = z.infer<typeof ModifySnapshotScheduleMessageSchema>

export const ModifyUsageLimitMessageSchema = z.object({
  UsageLimitId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The identifier of the usage limit to modify.' }),
  ),
  Amount: z
    .intersection(
      LongOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The new limit amount. For more information about this parameter, see <a>UsageLimit</a>. ',
        }),
    )
    .exactOptional(),
  BreachAction: z
    .intersection(
      UsageLimitBreachActionSchema,
      z
        .any()
        .meta({
          description:
            'The new action that Amazon Redshift takes when the limit is reached. For more information about this parameter, see <a>UsageLimit</a>. ',
        }),
    )
    .exactOptional(),
})

export type ModifyUsageLimitMessage = z.infer<typeof ModifyUsageLimitMessageSchema>

export const PartnerIntegrationInputMessageSchema = z.object({
  AccountId: z.intersection(
    PartnerIntegrationAccountIdSchema,
    z.any().meta({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
  ),
  ClusterIdentifier: z.intersection(
    PartnerIntegrationClusterIdentifierSchema,
    z
      .any()
      .meta({
        description: 'The cluster identifier of the cluster that receives data from the partner.',
      }),
  ),
  DatabaseName: z.intersection(
    PartnerIntegrationDatabaseNameSchema,
    z.any().meta({ description: 'The name of the database that receives data from the partner.' }),
  ),
  PartnerName: z.intersection(
    PartnerIntegrationPartnerNameSchema,
    z.any().meta({ description: 'The name of the partner that is authorized to send data.' }),
  ),
})

export type PartnerIntegrationInputMessage = z.infer<typeof PartnerIntegrationInputMessageSchema>

export const PurchaseReservedNodeOfferingMessageSchema = z
  .object({
    ReservedNodeOfferingId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the reserved node offering you want to purchase.',
        }),
    ),
    NodeCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of reserved nodes that you want to purchase.</p> <p>Default: <code>1</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type PurchaseReservedNodeOfferingMessage = z.infer<
  typeof PurchaseReservedNodeOfferingMessageSchema
>

export const RebootClusterMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The cluster identifier.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type RebootClusterMessage = z.infer<typeof RebootClusterMessageSchema>

export const RejectDataShareMessageSchema = z.object({
  DataShareArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the datashare to reject.' }),
  ),
})

export type RejectDataShareMessage = z.infer<typeof RejectDataShareMessageSchema>

export const ResetClusterParameterGroupMessageSchema = z
  .object({
    ParameterGroupName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the cluster parameter group to be reset.' }),
    ),
    ResetAllParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, all parameters in the specified parameter group will be reset to their default values. </p> <p>Default: <code>true</code> </p>',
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
              '<p>An array of names of parameters to be reset. If <i>ResetAllParameters</i> option is not used, then at least one parameter name must be supplied. </p> <p>Constraints: A maximum of 20 parameters can be reset in a single request.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ResetClusterParameterGroupMessage = z.infer<
  typeof ResetClusterParameterGroupMessageSchema
>

export const RestoreFromClusterSnapshotMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the cluster that will be created from restoring the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
        }),
    ),
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive. You must specify this parameter or <code>snapshotArn</code>, but not both.</p> <p>Example: <code>my-snapshot-id</code> </p>",
          }),
      )
      .exactOptional(),
    SnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot associated with the message to restore from a cluster. You must specify this parameter or <code>snapshotIdentifier</code>, but not both.',
          }),
      )
      .exactOptional(),
    SnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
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
              '<p>The port number on which the cluster accepts connections.</p> <p>Default: The same port as the original cluster.</p> <p>Constraints: Must be between <code>1115</code> and <code>65535</code>.</p>',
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
              '<p>The Amazon EC2 Availability Zone in which to restore the cluster.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Example: <code>us-east-2a</code> </p>',
          }),
      )
      .exactOptional(),
    AllowVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. </p> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    ClusterSubnetGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the subnet group where you want to cluster restored.</p> <p>A snapshot of cluster in VPC can be restored only in VPC. Therefore, you must provide subnet group name where you want the cluster restored.</p>',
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
              'If <code>true</code>, the cluster can be accessed from a public network. ',
          }),
      )
      .exactOptional(),
    OwnerAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
          }),
      )
      .exactOptional(),
    HsmClientCertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          }),
      )
      .exactOptional(),
    HsmConfigurationIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          }),
      )
      .exactOptional(),
    ElasticIp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Elastic IP (EIP) address for the cluster. Don't specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on.",
          }),
      )
      .exactOptional(),
    ClusterParameterGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ClusterSecurityGroups: z
      .intersection(
        ClusterSecurityGroupNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p> <p>Cluster security groups only apply to clusters outside of VPCs.</p>',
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
              '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p> <p>VPC security groups only apply to clusters in VPCs.</p>',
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
              '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: The value selected for the cluster from which the snapshot was taken. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide. </p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: The value selected for the cluster from which the snapshot was taken.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
          }),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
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
              'The Key Management Service (KMS) key ID of the encryption key that encrypts data in the cluster restored from a shared snapshot. You can also provide the key ID when you restore from an unencrypted snapshot to an encrypted cluster in the same account. Additionally, you can specify a new KMS key ID when you restore from an encrypted snapshot in the same account in order to change it. In that case, the restored cluster is encrypted with the new KMS key ID.',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The node type that the restored cluster will be provisioned with.</p> <p>Default: The node type of the cluster from which the snapshot was taken. You can modify this if you are using any DS node type. In that case, you can choose to restore into another DS node type of the same size. For example, you can restore ds1.8xlarge into ds2.8xlarge, or ds1.xlarge into ds2.xlarge. If you have a DC instance type, you must restore into that same instance type and size. In other words, you can only restore a dc1.large instance type into another dc1.large instance type or dc2.large instance type. You can\'t restore dc1.8xlarge to dc2.8xlarge. First restore to a dc1.8xlarge cluster, then resize to a dc2.8large cluster. For more information about node types, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-about-clusters-and-nodes"> About Clusters and Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    EnhancedVpcRouting: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          }),
      )
      .exactOptional(),
    AdditionalInfo: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved.' }))
      .exactOptional(),
    IamRoles: z
      .intersection(
        IamRoleArnListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    MaintenanceTrackName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the maintenance track for the restored cluster. When you take a snapshot, the snapshot inherits the <code>MaintenanceTrack</code> value from the cluster. The snapshot might be on a different track than the cluster that was the source for the snapshot. For example, suppose that you take a snapshot of a cluster that is on the current track and then change the cluster to be on the trailing track. In this case, the snapshot and the source cluster are on different tracks.',
          }),
      )
      .exactOptional(),
    SnapshotScheduleIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique identifier for the snapshot schedule.' }),
      )
      .exactOptional(),
    NumberOfNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The number of nodes specified when provisioning the restored cluster.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneRelocation: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is restored.',
          }),
      )
      .exactOptional(),
    AquaConfigurationStatus: z
      .intersection(
        AquaConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          }),
      )
      .exactOptional(),
    DefaultIamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified while it was restored from a snapshot.',
          }),
      )
      .exactOptional(),
    ReservedNodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the target reserved node offering.' }),
      )
      .exactOptional(),
    TargetReservedNodeOfferingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the target reserved node offering.' }),
      )
      .exactOptional(),
    Encrypted: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Enables support for restoring an unencrypted snapshot to a cluster encrypted with Key Management Service (KMS) and a customer managed key.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type RestoreFromClusterSnapshotMessage = z.infer<
  typeof RestoreFromClusterSnapshotMessageSchema
>

export const RestoreTableFromClusterSnapshotMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the Amazon Redshift cluster to restore the table to.',
        }),
    ),
    SnapshotIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the snapshot to restore the table from. This snapshot must have been created from the Amazon Redshift cluster specified by the <code>ClusterIdentifier</code> parameter.',
        }),
    ),
    SourceDatabaseName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the source database that contains the table to restore from.',
        }),
    ),
    SourceSchemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the source schema that contains the table to restore from. If you do not specify a <code>SourceSchemaName</code> value, the default is <code>public</code>.',
          }),
      )
      .exactOptional(),
    SourceTableName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the source table to restore from.' }),
    ),
    TargetDatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database to restore the table to.' }),
      )
      .exactOptional(),
    TargetSchemaName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the schema to restore the table to.' }),
      )
      .exactOptional(),
    NewTableName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the table to create as a result of the current request.',
        }),
    ),
    EnableCaseSensitiveIdentifier: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether name identifiers for database, schema, and table are case sensitive. If <code>true</code>, the names are case sensitive. If <code>false</code> (default), the names are not case sensitive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type RestoreTableFromClusterSnapshotMessage = z.infer<
  typeof RestoreTableFromClusterSnapshotMessageSchema
>

export const RevokeClusterSecurityGroupIngressMessageSchema = z
  .object({
    ClusterSecurityGroupName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the security Group from which to revoke the ingress rule.',
        }),
    ),
    CIDRIP: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP range for which to revoke access. This range must be a valid Classless Inter-Domain Routing (CIDR) block of IP addresses. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code> and <code>EC2SecurityGroupOwnerId</code> cannot be provided. ',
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
              'The name of the EC2 Security Group whose access is to be revoked. If <code>EC2SecurityGroupName</code> is specified, <code>EC2SecurityGroupOwnerId</code> must also be provided and <code>CIDRIP</code> cannot be provided. ',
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
              '<p>The Amazon Web Services account number of the owner of the security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID is not an acceptable value. If <code>EC2SecurityGroupOwnerId</code> is specified, <code>EC2SecurityGroupName</code> must also be provided. and <code>CIDRIP</code> cannot be provided. </p> <p>Example: <code>111122223333</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type RevokeClusterSecurityGroupIngressMessage = z.infer<
  typeof RevokeClusterSecurityGroupIngressMessageSchema
>

export const RevokeEndpointAccessMessageSchema = z.object({
  ClusterIdentifier: z
    .intersection(StringSchema, z.any().meta({ description: 'The cluster to revoke access from.' }))
    .exactOptional(),
  Account: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services account ID whose access is to be revoked.' }),
    )
    .exactOptional(),
  VpcIds: z
    .intersection(
      VpcIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'The virtual private cloud (VPC) identifiers for which access is to be revoked.',
        }),
    )
    .exactOptional(),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.',
        }),
    )
    .exactOptional(),
})

export type RevokeEndpointAccessMessage = z.infer<typeof RevokeEndpointAccessMessageSchema>

export const RevokeSnapshotAccessMessageSchema = z
  .object({
    SnapshotIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the snapshot that the account can no longer access.',
          }),
      )
      .exactOptional(),
    SnapshotArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot associated with the message to revoke access.',
          }),
      )
      .exactOptional(),
    SnapshotClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
          }),
      )
      .exactOptional(),
    AccountWithRestoreAccess: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Amazon Web Services account that can no longer restore the specified snapshot.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type RevokeSnapshotAccessMessage = z.infer<typeof RevokeSnapshotAccessMessageSchema>

export const RotateEncryptionKeyMessageSchema = z
  .object({
    ClusterIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier of the cluster that you want to rotate the encryption keys for.</p> <p>Constraints: Must be the name of valid cluster that has encryption enabled.</p>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type RotateEncryptionKeyMessage = z.infer<typeof RotateEncryptionKeyMessageSchema>

export const UpdatePartnerStatusInputMessageSchema = z.object({
  AccountId: z.intersection(
    PartnerIntegrationAccountIdSchema,
    z.any().meta({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
  ),
  ClusterIdentifier: z.intersection(
    PartnerIntegrationClusterIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The cluster identifier of the cluster whose partner integration status is being updated.',
      }),
  ),
  DatabaseName: z.intersection(
    PartnerIntegrationDatabaseNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the database whose partner integration status is being updated.',
      }),
  ),
  PartnerName: z.intersection(
    PartnerIntegrationPartnerNameSchema,
    z
      .any()
      .meta({ description: 'The name of the partner whose integration status is being updated.' }),
  ),
  Status: z.intersection(
    PartnerIntegrationStatusSchema,
    z.any().meta({ description: 'The value of the updated status.' }),
  ),
  StatusMessage: z
    .intersection(
      PartnerIntegrationStatusMessageSchema,
      z.any().meta({ description: 'The status message provided by the partner.' }),
    )
    .exactOptional(),
})

export type UpdatePartnerStatusInputMessage = z.infer<typeof UpdatePartnerStatusInputMessageSchema>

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

export const getActionAcceptReservedNodeExchangeHandler = defineHandler({
  query: z.object({
    ReservedNodeId: z.string().max(2147483647),
    TargetReservedNodeOfferingId: z.string().max(2147483647),
    Action: z.literal('AcceptReservedNodeExchange'),
    Version: z.literal('2012-12-01'),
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

export const postActionAcceptReservedNodeExchangeHandler = defineHandler({
  query: z.object({
    Action: z.literal('AcceptReservedNodeExchange'),
    Version: z.literal('2012-12-01'),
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

export const getActionAddPartnerHandler = defineHandler({
  query: z.object({
    AccountId: z
      .string()
      .regex(/^[0-9]+$/)
      .length(12),
    ClusterIdentifier: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    DatabaseName: z
      .string()
      .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
      .max(127),
    PartnerName: z
      .string()
      .regex(/^[a-zA-Z0-9\-_]+$/)
      .max(255),
    Action: z.literal('AddPartner'),
    Version: z.literal('2012-12-01'),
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

export const postActionAddPartnerHandler = defineHandler({
  query: z.object({ Action: z.literal('AddPartner'), Version: z.literal('2012-12-01') }),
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

export const getActionAssociateDataShareConsumerHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647),
    AssociateEntireAccount: z.stringbool().exactOptional(),
    ConsumerArn: z.string().max(2147483647).exactOptional(),
    ConsumerRegion: z.string().max(2147483647).exactOptional(),
    Action: z.literal('AssociateDataShareConsumer'),
    Version: z.literal('2012-12-01'),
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

export const postActionAssociateDataShareConsumerHandler = defineHandler({
  query: z.object({
    Action: z.literal('AssociateDataShareConsumer'),
    Version: z.literal('2012-12-01'),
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

export const getActionAuthorizeClusterSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    ClusterSecurityGroupName: z.string().max(2147483647),
    CIDRIP: z.string().max(2147483647).exactOptional(),
    EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
    EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
    Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
    Version: z.literal('2012-12-01'),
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

export const postActionAuthorizeClusterSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
    Version: z.literal('2012-12-01'),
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

export const getActionAuthorizeDataShareHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647),
    ConsumerIdentifier: z.string().max(2147483647),
    Action: z.literal('AuthorizeDataShare'),
    Version: z.literal('2012-12-01'),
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

export const postActionAuthorizeDataShareHandler = defineHandler({
  query: z.object({ Action: z.literal('AuthorizeDataShare'), Version: z.literal('2012-12-01') }),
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

export const getActionAuthorizeEndpointAccessHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    Account: z.string().max(2147483647),
    VpcIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('AuthorizeEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionAuthorizeEndpointAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('AuthorizeEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const getActionAuthorizeSnapshotAccessHandler = defineHandler({
  query: z.object({
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotArn: z.string().max(2147483647).exactOptional(),
    SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
    AccountWithRestoreAccess: z.string().max(2147483647),
    Action: z.literal('AuthorizeSnapshotAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionAuthorizeSnapshotAccessHandler = defineHandler({
  query: z.object({
    Action: z.literal('AuthorizeSnapshotAccess'),
    Version: z.literal('2012-12-01'),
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

export const getActionBatchDeleteClusterSnapshotsHandler = defineHandler({
  query: z.object({
    Identifiers: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(DeleteClusterSnapshotMessageSchema, z.any())),
    ),
    Action: z.literal('BatchDeleteClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const postActionBatchDeleteClusterSnapshotsHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchDeleteClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const getActionBatchModifyClusterSnapshotsHandler = defineHandler({
  query: z.object({
    SnapshotIdentifierList: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Force: z.stringbool().exactOptional(),
    Action: z.literal('BatchModifyClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const postActionBatchModifyClusterSnapshotsHandler = defineHandler({
  query: z.object({
    Action: z.literal('BatchModifyClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const getActionCancelResizeHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('CancelResize'),
    Version: z.literal('2012-12-01'),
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

export const postActionCancelResizeHandler = defineHandler({
  query: z.object({ Action: z.literal('CancelResize'), Version: z.literal('2012-12-01') }),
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

export const getActionCopyClusterSnapshotHandler = defineHandler({
  query: z.object({
    SourceSnapshotIdentifier: z.string().max(2147483647),
    SourceSnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
    TargetSnapshotIdentifier: z.string().max(2147483647),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('CopyClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionCopyClusterSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('CopyClusterSnapshot'), Version: z.literal('2012-12-01') }),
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

export const getActionCreateAuthenticationProfileHandler = defineHandler({
  query: z.object({
    AuthenticationProfileName: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    AuthenticationProfileContent: z.string().max(2147483647),
    Action: z.literal('CreateAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateAuthenticationProfileHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateClusterHandler = defineHandler({
  query: z.object({
    DBName: z.string().max(2147483647).exactOptional(),
    ClusterIdentifier: z.string().max(2147483647),
    ClusterType: z.string().max(2147483647).exactOptional(),
    NodeType: z.string().max(2147483647),
    MasterUsername: z.string().max(2147483647),
    MasterUserPassword: z.string().max(2147483647),
    ClusterSecurityGroups: z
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
    ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
    AvailabilityZone: z.string().max(2147483647).exactOptional(),
    PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
    ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ClusterVersion: z.string().max(2147483647).exactOptional(),
    AllowVersionUpgrade: z.stringbool().exactOptional(),
    NumberOfNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PubliclyAccessible: z.stringbool().exactOptional(),
    Encrypted: z.stringbool().exactOptional(),
    HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
    HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
    ElasticIp: z.string().max(2147483647).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    KmsKeyId: z.string().max(2147483647).exactOptional(),
    EnhancedVpcRouting: z.stringbool().exactOptional(),
    AdditionalInfo: z.string().max(2147483647).exactOptional(),
    IamRoles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
    SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
    AvailabilityZoneRelocation: z.stringbool().exactOptional(),
    AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
    DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
    LoadSampleData: z.string().max(2147483647).exactOptional(),
    Action: z.literal('CreateCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionCreateClusterParameterGroupHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647),
    ParameterGroupFamily: z.string().max(2147483647),
    Description: z.string().max(2147483647),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateClusterSecurityGroupHandler = defineHandler({
  query: z.object({
    ClusterSecurityGroupName: z.string().max(2147483647),
    Description: z.string().max(2147483647),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateClusterSecurityGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateClusterSecurityGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateClusterSecurityGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateClusterSnapshotHandler = defineHandler({
  query: z.object({
    SnapshotIdentifier: z.string().max(2147483647),
    ClusterIdentifier: z.string().max(2147483647),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateClusterSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateClusterSnapshot'), Version: z.literal('2012-12-01') }),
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

export const getActionCreateClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    ClusterSubnetGroupName: z.string().max(2147483647),
    Description: z.string().max(2147483647),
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
    Action: z.literal('CreateClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateEndpointAccessHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    ResourceOwner: z.string().max(2147483647).exactOptional(),
    EndpointName: z.string().max(2147483647),
    SubnetGroupName: z.string().max(2147483647),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateEndpointAccessHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateEndpointAccess'), Version: z.literal('2012-12-01') }),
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
    SubscriptionName: z.string().max(2147483647),
    SnsTopicArn: z.string().max(2147483647),
    SourceType: z.string().max(2147483647).exactOptional(),
    SourceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    EventCategories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Severity: z.string().max(2147483647).exactOptional(),
    Enabled: z.stringbool().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateEventSubscription'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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

export const getActionCreateHsmClientCertificateHandler = defineHandler({
  query: z.object({
    HsmClientCertificateIdentifier: z.string().max(2147483647),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateHsmClientCertificate'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateHsmClientCertificateHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateHsmClientCertificate'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateHsmConfigurationHandler = defineHandler({
  query: z.object({
    HsmConfigurationIdentifier: z.string().max(2147483647),
    Description: z.string().max(2147483647),
    HsmIpAddress: z.string().max(2147483647),
    HsmPartitionName: z.string().max(2147483647),
    HsmPartitionPassword: z.string().max(2147483647),
    HsmServerPublicCertificate: z.string().max(2147483647),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateHsmConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateHsmConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateHsmConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateScheduledActionHandler = defineHandler({
  query: z.object({
    ScheduledActionName: z.string().max(2147483647),
    TargetAction: z
      .object({
        ResizeCluster: z
          .intersection(
            z
              .object({
                ClusterIdentifier: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'The unique identifier for the cluster to resize.' }),
                ),
                ClusterType: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({ description: 'The new cluster type for the specified cluster.' }),
                  )
                  .exactOptional(),
                NodeType: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                      }),
                  )
                  .exactOptional(),
                NumberOfNodes: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                      }),
                  )
                  .exactOptional(),
                Classic: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                      }),
                  )
                  .exactOptional(),
                ReservedNodeId: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The identifier of the reserved node.' }),
                  )
                  .exactOptional(),
                TargetReservedNodeOfferingId: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description: 'The identifier of the target reserved node offering.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
              }),
            z
              .any()
              .meta({
                description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
        PauseCluster: z
          .intersection(
            PauseClusterMessageSchema,
            z
              .any()
              .meta({
                description: 'An action that runs a <code>PauseCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
        ResumeCluster: z
          .intersection(
            ResumeClusterMessageSchema,
            z
              .any()
              .meta({
                description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
      }),
    Schedule: z.string().max(2147483647),
    IamRole: z.string().max(2147483647),
    ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Enable: z.stringbool().exactOptional(),
    Action: z.literal('CreateScheduledAction'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateScheduledActionHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateScheduledAction'), Version: z.literal('2012-12-01') }),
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

export const getActionCreateSnapshotCopyGrantHandler = defineHandler({
  query: z.object({
    SnapshotCopyGrantName: z.string().max(2147483647),
    KmsKeyId: z.string().max(2147483647).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateSnapshotCopyGrant'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateSnapshotCopyGrantHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateSnapshotCopyGrant'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateSnapshotScheduleHandler = defineHandler({
  query: z.object({
    ScheduleDefinitions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
    ScheduleDescription: z.string().max(2147483647).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    DryRun: z.stringbool().exactOptional(),
    NextInvocations: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('CreateSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateSnapshotScheduleHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const getActionCreateTagsHandler = defineHandler({
  query: z.object({
    ResourceName: z.string().max(2147483647),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(TagSchema, z.any())),
    ),
    Action: z.literal('CreateTags'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateTags'), Version: z.literal('2012-12-01') }),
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

export const getActionCreateUsageLimitHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    FeatureType: z.enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
    LimitType: z.enum(['time', 'data-scanned']),
    Amount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    Period: z.enum(['daily', 'weekly', 'monthly']).exactOptional(),
    BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(TagSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('CreateUsageLimit'),
    Version: z.literal('2012-12-01'),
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

export const postActionCreateUsageLimitHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateUsageLimit'), Version: z.literal('2012-12-01') }),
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

export const getActionDeauthorizeDataShareHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647),
    ConsumerIdentifier: z.string().max(2147483647),
    Action: z.literal('DeauthorizeDataShare'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeauthorizeDataShareHandler = defineHandler({
  query: z.object({ Action: z.literal('DeauthorizeDataShare'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteAuthenticationProfileHandler = defineHandler({
  query: z.object({
    AuthenticationProfileName: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    Action: z.literal('DeleteAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteAuthenticationProfileHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    SkipFinalClusterSnapshot: z.stringbool().exactOptional(),
    FinalClusterSnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    FinalClusterSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DeleteCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteClusterParameterGroupHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647),
    Action: z.literal('DeleteClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteClusterSecurityGroupHandler = defineHandler({
  query: z.object({
    ClusterSecurityGroupName: z.string().max(2147483647),
    Action: z.literal('DeleteClusterSecurityGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteClusterSecurityGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteClusterSecurityGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteClusterSnapshotHandler = defineHandler({
  query: z.object({
    SnapshotIdentifier: z.string().max(2147483647),
    SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DeleteClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteClusterSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteClusterSnapshot'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    ClusterSubnetGroupName: z.string().max(2147483647),
    Action: z.literal('DeleteClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteEndpointAccessHandler = defineHandler({
  query: z.object({
    EndpointName: z.string().max(2147483647),
    Action: z.literal('DeleteEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteEndpointAccessHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteEndpointAccess'), Version: z.literal('2012-12-01') }),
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
    SubscriptionName: z.string().max(2147483647),
    Action: z.literal('DeleteEventSubscription'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteHsmClientCertificateHandler = defineHandler({
  query: z.object({
    HsmClientCertificateIdentifier: z.string().max(2147483647),
    Action: z.literal('DeleteHsmClientCertificate'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteHsmClientCertificateHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteHsmClientCertificate'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteHsmConfigurationHandler = defineHandler({
  query: z.object({
    HsmConfigurationIdentifier: z.string().max(2147483647),
    Action: z.literal('DeleteHsmConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteHsmConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteHsmConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeletePartnerHandler = defineHandler({
  query: z.object({
    AccountId: z
      .string()
      .regex(/^[0-9]+$/)
      .length(12),
    ClusterIdentifier: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    DatabaseName: z
      .string()
      .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
      .max(127),
    PartnerName: z
      .string()
      .regex(/^[a-zA-Z0-9\-_]+$/)
      .max(255),
    Action: z.literal('DeletePartner'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeletePartnerHandler = defineHandler({
  query: z.object({ Action: z.literal('DeletePartner'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteScheduledActionHandler = defineHandler({
  query: z.object({
    ScheduledActionName: z.string().max(2147483647),
    Action: z.literal('DeleteScheduledAction'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteScheduledActionHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteSnapshotCopyGrantHandler = defineHandler({
  query: z.object({
    SnapshotCopyGrantName: z.string().max(2147483647),
    Action: z.literal('DeleteSnapshotCopyGrant'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteSnapshotCopyGrantHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteSnapshotCopyGrant'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteSnapshotScheduleHandler = defineHandler({
  query: z.object({
    ScheduleIdentifier: z.string().max(2147483647),
    Action: z.literal('DeleteSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteSnapshotScheduleHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const getActionDeleteTagsHandler = defineHandler({
  query: z.object({
    ResourceName: z.string().max(2147483647),
    TagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Action: z.literal('DeleteTags'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2012-12-01') }),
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

export const getActionDeleteUsageLimitHandler = defineHandler({
  query: z.object({
    UsageLimitId: z.string().max(2147483647),
    Action: z.literal('DeleteUsageLimit'),
    Version: z.literal('2012-12-01'),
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

export const postActionDeleteUsageLimitHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteUsageLimit'), Version: z.literal('2012-12-01') }),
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

export const getActionDescribeAccountAttributesHandler = defineHandler({
  query: z.object({
    AttributeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeAccountAttributes'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeAccountAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAccountAttributes'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeAuthenticationProfilesHandler = defineHandler({
  query: z.object({
    AuthenticationProfileName: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63)
      .exactOptional(),
    Action: z.literal('DescribeAuthenticationProfiles'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeAuthenticationProfilesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeAuthenticationProfiles'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterDbRevisionsHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeClusterDbRevisions'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterDbRevisionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterDbRevisions'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterParameterGroupsHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeClusterParameterGroups'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterParameterGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterParameterGroups'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterParametersHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647),
    Source: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeClusterParameters'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterParameters'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterSecurityGroupsHandler = defineHandler({
  query: z.object({
    ClusterSecurityGroupName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeClusterSecurityGroups'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterSecurityGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterSecurityGroups'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterSnapshotsHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotArn: z.string().max(2147483647).exactOptional(),
    SnapshotType: z.string().max(2147483647).exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    OwnerAccount: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    ClusterExists: z.stringbool().exactOptional(),
    SortingEntities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SnapshotSortingEntitySchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterSnapshotsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterSnapshots'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterSubnetGroupsHandler = defineHandler({
  query: z.object({
    ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeClusterSubnetGroups'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterSubnetGroupsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterSubnetGroups'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterTracksHandler = defineHandler({
  query: z.object({
    MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeClusterTracks'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterTracksHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterTracks'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClusterVersionsHandler = defineHandler({
  query: z.object({
    ClusterVersion: z.string().max(2147483647).exactOptional(),
    ClusterParameterGroupFamily: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeClusterVersions'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClusterVersionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusterVersions'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeClustersHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeClusters'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeClustersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeClusters'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeDataSharesHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeDataShares'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeDataSharesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDataShares'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeDataSharesForConsumerHandler = defineHandler({
  query: z.object({
    ConsumerArn: z.string().max(2147483647).exactOptional(),
    Status: z.enum(['ACTIVE', 'AVAILABLE']).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeDataSharesForConsumer'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeDataSharesForConsumerHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDataSharesForConsumer'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeDataSharesForProducerHandler = defineHandler({
  query: z.object({
    ProducerArn: z.string().max(2147483647).exactOptional(),
    Status: z
      .enum(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED'])
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeDataSharesForProducer'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeDataSharesForProducerHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDataSharesForProducer'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeDefaultClusterParametersHandler = defineHandler({
  query: z.object({
    ParameterGroupFamily: z.string().max(2147483647),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeDefaultClusterParameters'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeDefaultClusterParametersHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeDefaultClusterParameters'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeEndpointAccessHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    ResourceOwner: z.string().max(2147483647).exactOptional(),
    EndpointName: z.string().max(2147483647).exactOptional(),
    VpcId: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeEndpointAccessHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeEndpointAuthorizationHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    Account: z.string().max(2147483647).exactOptional(),
    Grantee: z.stringbool().exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeEndpointAuthorization'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeEndpointAuthorizationHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeEndpointAuthorization'),
    Version: z.literal('2012-12-01'),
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
    SourceType: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeEventCategories'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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
    SubscriptionName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeEventSubscriptions'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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
    SourceIdentifier: z.string().max(2147483647).exactOptional(),
    SourceType: z
      .enum([
        'cluster',
        'cluster-parameter-group',
        'cluster-security-group',
        'cluster-snapshot',
        'scheduled-action',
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
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeEvents'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeHsmClientCertificatesHandler = defineHandler({
  query: z.object({
    HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeHsmClientCertificates'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeHsmClientCertificatesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeHsmClientCertificates'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeHsmConfigurationsHandler = defineHandler({
  query: z.object({
    HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeHsmConfigurations'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeHsmConfigurationsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeHsmConfigurations'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeLoggingStatusHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('DescribeLoggingStatus'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeLoggingStatusHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeLoggingStatus'), Version: z.literal('2012-12-01') }),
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

export const getActionDescribeNodeConfigurationOptionsHandler = defineHandler({
  query: z.object({
    ActionType: z.enum(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotArn: z.string().max(2147483647).exactOptional(),
    OwnerAccount: z.string().max(2147483647).exactOptional(),
    Filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z
                  .intersection(
                    NodeConfigurationOptionsFilterNameSchema,
                    z.any().meta({ description: 'The name of the element to filter.' }),
                  )
                  .exactOptional(),
                Operator: z
                  .intersection(
                    OperatorTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
                      }),
                  )
                  .exactOptional(),
                Values: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description: 'A set of elements to filter the returned node configurations.',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeNodeConfigurationOptions'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeNodeConfigurationOptionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeNodeConfigurationOptions'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeOrderableClusterOptionsHandler = defineHandler({
  query: z.object({
    ClusterVersion: z.string().max(2147483647).exactOptional(),
    NodeType: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeOrderableClusterOptions'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeOrderableClusterOptionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeOrderableClusterOptions'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribePartnersHandler = defineHandler({
  query: z.object({
    AccountId: z
      .string()
      .regex(/^[0-9]+$/)
      .length(12),
    ClusterIdentifier: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    DatabaseName: z
      .string()
      .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
      .max(127)
      .exactOptional(),
    PartnerName: z
      .string()
      .regex(/^[a-zA-Z0-9\-_]+$/)
      .max(255)
      .exactOptional(),
    Action: z.literal('DescribePartners'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribePartnersHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribePartners'), Version: z.literal('2012-12-01') }),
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

export const getActionDescribeReservedNodeExchangeStatusHandler = defineHandler({
  query: z.object({
    ReservedNodeId: z.string().max(2147483647).exactOptional(),
    ReservedNodeExchangeRequestId: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeReservedNodeExchangeStatus'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeReservedNodeExchangeStatusHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedNodeExchangeStatus'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeReservedNodeOfferingsHandler = defineHandler({
  query: z.object({
    ReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeReservedNodeOfferings'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeReservedNodeOfferingsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedNodeOfferings'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeReservedNodesHandler = defineHandler({
  query: z.object({
    ReservedNodeId: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeReservedNodes'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeReservedNodesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeReservedNodes'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeResizeHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('DescribeResize'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeResizeHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeResize'), Version: z.literal('2012-12-01') }),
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

export const getActionDescribeScheduledActionsHandler = defineHandler({
  query: z.object({
    ScheduledActionName: z.string().max(2147483647).exactOptional(),
    TargetActionType: z.enum(['ResizeCluster', 'PauseCluster', 'ResumeCluster']).exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Active: z.stringbool().exactOptional(),
    Filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.intersection(
            z
              .object({
                Name: z.intersection(
                  ScheduledActionFilterNameSchema,
                  z.any().meta({ description: 'The type of element to filter. ' }),
                ),
                Values: z.intersection(
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.intersection(StringSchema, z.any())),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
                    }),
                ),
              })
              .meta({
                description: 'A set of elements to filter the returned scheduled actions. ',
              }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeScheduledActions'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeScheduledActionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeScheduledActions'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeSnapshotCopyGrantsHandler = defineHandler({
  query: z.object({
    SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeSnapshotCopyGrants'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeSnapshotCopyGrantsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeSnapshotCopyGrants'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeSnapshotSchedulesHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('DescribeSnapshotSchedules'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeSnapshotSchedulesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeSnapshotSchedules'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeStorageHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }),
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

export const postActionDescribeStorageHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }),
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

export const getActionDescribeTableRestoreStatusHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    TableRestoreRequestId: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DescribeTableRestoreStatus'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeTableRestoreStatusHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeTableRestoreStatus'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeTagsHandler = defineHandler({
  query: z.object({
    ResourceName: z.string().max(2147483647).exactOptional(),
    ResourceType: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeTags'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeTagsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeTags'),
    Version: z.literal('2012-12-01'),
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

export const getActionDescribeUsageLimitsHandler = defineHandler({
  query: z.object({
    UsageLimitId: z.string().max(2147483647).exactOptional(),
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    FeatureType: z
      .enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing'])
      .exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    TagKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    TagValues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('DescribeUsageLimits'),
    Version: z.literal('2012-12-01'),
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

export const postActionDescribeUsageLimitsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeUsageLimits'),
    Version: z.literal('2012-12-01'),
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

export const getActionDisableLoggingHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('DisableLogging'),
    Version: z.literal('2012-12-01'),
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

export const postActionDisableLoggingHandler = defineHandler({
  query: z.object({ Action: z.literal('DisableLogging'), Version: z.literal('2012-12-01') }),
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

export const getActionDisableSnapshotCopyHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('DisableSnapshotCopy'),
    Version: z.literal('2012-12-01'),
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

export const postActionDisableSnapshotCopyHandler = defineHandler({
  query: z.object({ Action: z.literal('DisableSnapshotCopy'), Version: z.literal('2012-12-01') }),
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

export const getActionDisassociateDataShareConsumerHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647),
    DisassociateEntireAccount: z.stringbool().exactOptional(),
    ConsumerArn: z.string().max(2147483647).exactOptional(),
    ConsumerRegion: z.string().max(2147483647).exactOptional(),
    Action: z.literal('DisassociateDataShareConsumer'),
    Version: z.literal('2012-12-01'),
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

export const postActionDisassociateDataShareConsumerHandler = defineHandler({
  query: z.object({
    Action: z.literal('DisassociateDataShareConsumer'),
    Version: z.literal('2012-12-01'),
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

export const getActionEnableLoggingHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    BucketName: z.string().max(2147483647).exactOptional(),
    S3KeyPrefix: z.string().max(2147483647).exactOptional(),
    LogDestinationType: z.enum(['s3', 'cloudwatch']).exactOptional(),
    LogExports: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    Action: z.literal('EnableLogging'),
    Version: z.literal('2012-12-01'),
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

export const postActionEnableLoggingHandler = defineHandler({
  query: z.object({ Action: z.literal('EnableLogging'), Version: z.literal('2012-12-01') }),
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

export const getActionEnableSnapshotCopyHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    DestinationRegion: z.string().max(2147483647),
    RetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('EnableSnapshotCopy'),
    Version: z.literal('2012-12-01'),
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

export const postActionEnableSnapshotCopyHandler = defineHandler({
  query: z.object({ Action: z.literal('EnableSnapshotCopy'), Version: z.literal('2012-12-01') }),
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

export const getActionGetClusterCredentialsHandler = defineHandler({
  query: z.object({
    DbUser: z.string().max(2147483647),
    DbName: z.string().max(2147483647).exactOptional(),
    ClusterIdentifier: z.string().max(2147483647),
    DurationSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    AutoCreate: z.stringbool().exactOptional(),
    DbGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('GetClusterCredentials'),
    Version: z.literal('2012-12-01'),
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

export const postActionGetClusterCredentialsHandler = defineHandler({
  query: z.object({ Action: z.literal('GetClusterCredentials'), Version: z.literal('2012-12-01') }),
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

export const getActionGetClusterCredentialsWithIAMHandler = defineHandler({
  query: z.object({
    DbName: z.string().max(2147483647).exactOptional(),
    ClusterIdentifier: z.string().max(2147483647),
    DurationSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('GetClusterCredentialsWithIAM'),
    Version: z.literal('2012-12-01'),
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

export const postActionGetClusterCredentialsWithIAMHandler = defineHandler({
  query: z.object({
    Action: z.literal('GetClusterCredentialsWithIAM'),
    Version: z.literal('2012-12-01'),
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

export const getActionGetReservedNodeExchangeConfigurationOptionsHandler = defineHandler({
  query: z.object({
    ActionType: z.enum(['restore-cluster', 'resize-cluster']),
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
    Version: z.literal('2012-12-01'),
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

export const postActionGetReservedNodeExchangeConfigurationOptionsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
    Version: z.literal('2012-12-01'),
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

export const getActionGetReservedNodeExchangeOfferingsHandler = defineHandler({
  query: z.object({
    ReservedNodeId: z.string().max(2147483647),
    MaxRecords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Marker: z.string().max(2147483647).exactOptional(),
    Action: z.literal('GetReservedNodeExchangeOfferings'),
    Version: z.literal('2012-12-01'),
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

export const postActionGetReservedNodeExchangeOfferingsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Action: z.literal('GetReservedNodeExchangeOfferings'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyAquaConfigurationHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
    Action: z.literal('ModifyAquaConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyAquaConfigurationHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyAquaConfiguration'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyAuthenticationProfileHandler = defineHandler({
  query: z.object({
    AuthenticationProfileName: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    AuthenticationProfileContent: z.string().max(2147483647),
    Action: z.literal('ModifyAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyAuthenticationProfileHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyAuthenticationProfile'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    ClusterType: z.string().max(2147483647).exactOptional(),
    NodeType: z.string().max(2147483647).exactOptional(),
    NumberOfNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ClusterSecurityGroups: z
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
    MasterUserPassword: z.string().max(2147483647).exactOptional(),
    ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
    ClusterVersion: z.string().max(2147483647).exactOptional(),
    AllowVersionUpgrade: z.stringbool().exactOptional(),
    HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
    HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
    NewClusterIdentifier: z.string().max(2147483647).exactOptional(),
    PubliclyAccessible: z.stringbool().exactOptional(),
    ElasticIp: z.string().max(2147483647).exactOptional(),
    EnhancedVpcRouting: z.stringbool().exactOptional(),
    MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
    Encrypted: z.stringbool().exactOptional(),
    KmsKeyId: z.string().max(2147483647).exactOptional(),
    AvailabilityZoneRelocation: z.stringbool().exactOptional(),
    AvailabilityZone: z.string().max(2147483647).exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('ModifyCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionModifyClusterDbRevisionHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    RevisionTarget: z.string().max(2147483647),
    Action: z.literal('ModifyClusterDbRevision'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterDbRevisionHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyClusterDbRevision'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyClusterIamRolesHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    AddIamRoles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    RemoveIamRoles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
    Action: z.literal('ModifyClusterIamRoles'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterIamRolesHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyClusterIamRoles'), Version: z.literal('2012-12-01') }),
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

export const getActionModifyClusterMaintenanceHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    DeferMaintenance: z.stringbool().exactOptional(),
    DeferMaintenanceIdentifier: z.string().max(2147483647).exactOptional(),
    DeferMaintenanceStartTime: z.iso.datetime({ offset: true }).exactOptional(),
    DeferMaintenanceEndTime: z.iso.datetime({ offset: true }).exactOptional(),
    DeferMaintenanceDuration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('ModifyClusterMaintenance'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterMaintenanceHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyClusterMaintenance'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyClusterParameterGroupHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647),
    Parameters: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.intersection(
          z
            .object({
              ParameterName: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'The name of the parameter.' }),
                )
                .exactOptional(),
              ParameterValue: z
                .intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                    }),
                )
                .exactOptional(),
              Description: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'A description of the parameter.' }),
                )
                .exactOptional(),
              Source: z
                .intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The source of the parameter value, such as "engine-default" or "user".',
                    }),
                )
                .exactOptional(),
              DataType: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'The data type of the parameter.' }),
                )
                .exactOptional(),
              AllowedValues: z
                .intersection(
                  StringSchema,
                  z.any().meta({ description: 'The valid range of values for the parameter.' }),
                )
                .exactOptional(),
              ApplyType: z
                .intersection(
                  ParameterApplyTypeSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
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
                        'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
            })
            .meta({ description: 'Describes a parameter in a cluster parameter group.' }),
          z.any(),
        ),
      ),
    ),
    Action: z.literal('ModifyClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyClusterSnapshotHandler = defineHandler({
  query: z.object({
    SnapshotIdentifier: z.string().max(2147483647),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Force: z.stringbool().exactOptional(),
    Action: z.literal('ModifyClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterSnapshotHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyClusterSnapshot'), Version: z.literal('2012-12-01') }),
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

export const getActionModifyClusterSnapshotScheduleHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
    DisassociateSchedule: z.stringbool().exactOptional(),
    Action: z.literal('ModifyClusterSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterSnapshotScheduleHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyClusterSnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    ClusterSubnetGroupName: z.string().max(2147483647),
    Description: z.string().max(2147483647).exactOptional(),
    SubnetIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Action: z.literal('ModifyClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyClusterSubnetGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyClusterSubnetGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyEndpointAccessHandler = defineHandler({
  query: z.object({
    EndpointName: z.string().max(2147483647),
    VpcSecurityGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Action: z.literal('ModifyEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyEndpointAccessHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyEndpointAccess'), Version: z.literal('2012-12-01') }),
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
    SubscriptionName: z.string().max(2147483647),
    SnsTopicArn: z.string().max(2147483647).exactOptional(),
    SourceType: z.string().max(2147483647).exactOptional(),
    SourceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    EventCategories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Severity: z.string().max(2147483647).exactOptional(),
    Enabled: z.stringbool().exactOptional(),
    Action: z.literal('ModifyEventSubscription'),
    Version: z.literal('2012-12-01'),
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
    Version: z.literal('2012-12-01'),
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

export const getActionModifyScheduledActionHandler = defineHandler({
  query: z.object({
    ScheduledActionName: z.string().max(2147483647),
    TargetAction: z
      .object({
        ResizeCluster: z
          .intersection(
            z
              .object({
                ClusterIdentifier: z.intersection(
                  StringSchema,
                  z.any().meta({ description: 'The unique identifier for the cluster to resize.' }),
                ),
                ClusterType: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({ description: 'The new cluster type for the specified cluster.' }),
                  )
                  .exactOptional(),
                NodeType: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
                      }),
                  )
                  .exactOptional(),
                NumberOfNodes: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
                      }),
                  )
                  .exactOptional(),
                Classic: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
                      }),
                  )
                  .exactOptional(),
                ReservedNodeId: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The identifier of the reserved node.' }),
                  )
                  .exactOptional(),
                TargetReservedNodeOfferingId: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description: 'The identifier of the target reserved node offering.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
              }),
            z
              .any()
              .meta({
                description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
        PauseCluster: z
          .intersection(
            PauseClusterMessageSchema,
            z
              .any()
              .meta({
                description: 'An action that runs a <code>PauseCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
        ResumeCluster: z
          .intersection(
            ResumeClusterMessageSchema,
            z
              .any()
              .meta({
                description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
      })
      .exactOptional(),
    Schedule: z.string().max(2147483647).exactOptional(),
    IamRole: z.string().max(2147483647).exactOptional(),
    ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
    StartTime: z.iso.datetime({ offset: true }).exactOptional(),
    EndTime: z.iso.datetime({ offset: true }).exactOptional(),
    Enable: z.stringbool().exactOptional(),
    Action: z.literal('ModifyScheduledAction'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyScheduledActionHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyScheduledAction'), Version: z.literal('2012-12-01') }),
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

export const getActionModifySnapshotCopyRetentionPeriodHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    RetentionPeriod: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    Manual: z.stringbool().exactOptional(),
    Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifySnapshotCopyRetentionPeriodHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifySnapshotScheduleHandler = defineHandler({
  query: z.object({
    ScheduleIdentifier: z.string().max(2147483647),
    ScheduleDefinitions: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.intersection(StringSchema, z.any())),
    ),
    Action: z.literal('ModifySnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifySnapshotScheduleHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifySnapshotSchedule'),
    Version: z.literal('2012-12-01'),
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

export const getActionModifyUsageLimitHandler = defineHandler({
  query: z.object({
    UsageLimitId: z.string().max(2147483647),
    Amount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
    Action: z.literal('ModifyUsageLimit'),
    Version: z.literal('2012-12-01'),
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

export const postActionModifyUsageLimitHandler = defineHandler({
  query: z.object({ Action: z.literal('ModifyUsageLimit'), Version: z.literal('2012-12-01') }),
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

export const getActionPauseClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('PauseCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionPauseClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('PauseCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionPurchaseReservedNodeOfferingHandler = defineHandler({
  query: z.object({
    ReservedNodeOfferingId: z.string().max(2147483647),
    NodeCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('PurchaseReservedNodeOffering'),
    Version: z.literal('2012-12-01'),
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

export const postActionPurchaseReservedNodeOfferingHandler = defineHandler({
  query: z.object({
    Action: z.literal('PurchaseReservedNodeOffering'),
    Version: z.literal('2012-12-01'),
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

export const getActionRebootClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('RebootCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionRebootClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('RebootCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionRejectDataShareHandler = defineHandler({
  query: z.object({
    DataShareArn: z.string().max(2147483647),
    Action: z.literal('RejectDataShare'),
    Version: z.literal('2012-12-01'),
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

export const postActionRejectDataShareHandler = defineHandler({
  query: z.object({ Action: z.literal('RejectDataShare'), Version: z.literal('2012-12-01') }),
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

export const getActionResetClusterParameterGroupHandler = defineHandler({
  query: z.object({
    ParameterGroupName: z.string().max(2147483647),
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
                    z.any().meta({ description: 'The name of the parameter.' }),
                  )
                  .exactOptional(),
                ParameterValue: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                      }),
                  )
                  .exactOptional(),
                Description: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'A description of the parameter.' }),
                  )
                  .exactOptional(),
                Source: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The source of the parameter value, such as "engine-default" or "user".',
                      }),
                  )
                  .exactOptional(),
                DataType: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The data type of the parameter.' }),
                  )
                  .exactOptional(),
                AllowedValues: z
                  .intersection(
                    StringSchema,
                    z.any().meta({ description: 'The valid range of values for the parameter.' }),
                  )
                  .exactOptional(),
                ApplyType: z
                  .intersection(
                    ParameterApplyTypeSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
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
                          'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
              })
              .meta({ description: 'Describes a parameter in a cluster parameter group.' }),
            z.any(),
          ),
        ),
      )
      .exactOptional(),
    Action: z.literal('ResetClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const postActionResetClusterParameterGroupHandler = defineHandler({
  query: z.object({
    Action: z.literal('ResetClusterParameterGroup'),
    Version: z.literal('2012-12-01'),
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

export const getActionResizeClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    ClusterType: z.string().max(2147483647).exactOptional(),
    NodeType: z.string().max(2147483647).exactOptional(),
    NumberOfNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Classic: z.stringbool().exactOptional(),
    ReservedNodeId: z.string().max(2147483647).exactOptional(),
    TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
    Action: z.literal('ResizeCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionResizeClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ResizeCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionRestoreFromClusterSnapshotHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotArn: z.string().max(2147483647).exactOptional(),
    SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
    Port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    AvailabilityZone: z.string().max(2147483647).exactOptional(),
    AllowVersionUpgrade: z.stringbool().exactOptional(),
    ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
    PubliclyAccessible: z.stringbool().exactOptional(),
    OwnerAccount: z.string().max(2147483647).exactOptional(),
    HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
    HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
    ElasticIp: z.string().max(2147483647).exactOptional(),
    ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
    ClusterSecurityGroups: z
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
    PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
    AutomatedSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ManualSnapshotRetentionPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    KmsKeyId: z.string().max(2147483647).exactOptional(),
    NodeType: z.string().max(2147483647).exactOptional(),
    EnhancedVpcRouting: z.stringbool().exactOptional(),
    AdditionalInfo: z.string().max(2147483647).exactOptional(),
    IamRoles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
    SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
    NumberOfNodes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    AvailabilityZoneRelocation: z.stringbool().exactOptional(),
    AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
    DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
    ReservedNodeId: z.string().max(2147483647).exactOptional(),
    TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
    Encrypted: z.stringbool().exactOptional(),
    Action: z.literal('RestoreFromClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionRestoreFromClusterSnapshotHandler = defineHandler({
  query: z.object({
    Action: z.literal('RestoreFromClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const getActionRestoreTableFromClusterSnapshotHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    SnapshotIdentifier: z.string().max(2147483647),
    SourceDatabaseName: z.string().max(2147483647),
    SourceSchemaName: z.string().max(2147483647).exactOptional(),
    SourceTableName: z.string().max(2147483647),
    TargetDatabaseName: z.string().max(2147483647).exactOptional(),
    TargetSchemaName: z.string().max(2147483647).exactOptional(),
    NewTableName: z.string().max(2147483647),
    EnableCaseSensitiveIdentifier: z.stringbool().exactOptional(),
    Action: z.literal('RestoreTableFromClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const postActionRestoreTableFromClusterSnapshotHandler = defineHandler({
  query: z.object({
    Action: z.literal('RestoreTableFromClusterSnapshot'),
    Version: z.literal('2012-12-01'),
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

export const getActionResumeClusterHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('ResumeCluster'),
    Version: z.literal('2012-12-01'),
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

export const postActionResumeClusterHandler = defineHandler({
  query: z.object({ Action: z.literal('ResumeCluster'), Version: z.literal('2012-12-01') }),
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

export const getActionRevokeClusterSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    ClusterSecurityGroupName: z.string().max(2147483647),
    CIDRIP: z.string().max(2147483647).exactOptional(),
    EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
    EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
    Action: z.literal('RevokeClusterSecurityGroupIngress'),
    Version: z.literal('2012-12-01'),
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

export const postActionRevokeClusterSecurityGroupIngressHandler = defineHandler({
  query: z.object({
    Action: z.literal('RevokeClusterSecurityGroupIngress'),
    Version: z.literal('2012-12-01'),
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

export const getActionRevokeEndpointAccessHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647).exactOptional(),
    Account: z.string().max(2147483647).exactOptional(),
    VpcIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      )
      .exactOptional(),
    Force: z.stringbool().exactOptional(),
    Action: z.literal('RevokeEndpointAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionRevokeEndpointAccessHandler = defineHandler({
  query: z.object({ Action: z.literal('RevokeEndpointAccess'), Version: z.literal('2012-12-01') }),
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

export const getActionRevokeSnapshotAccessHandler = defineHandler({
  query: z.object({
    SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
    SnapshotArn: z.string().max(2147483647).exactOptional(),
    SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
    AccountWithRestoreAccess: z.string().max(2147483647),
    Action: z.literal('RevokeSnapshotAccess'),
    Version: z.literal('2012-12-01'),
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

export const postActionRevokeSnapshotAccessHandler = defineHandler({
  query: z.object({ Action: z.literal('RevokeSnapshotAccess'), Version: z.literal('2012-12-01') }),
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

export const getActionRotateEncryptionKeyHandler = defineHandler({
  query: z.object({
    ClusterIdentifier: z.string().max(2147483647),
    Action: z.literal('RotateEncryptionKey'),
    Version: z.literal('2012-12-01'),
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

export const postActionRotateEncryptionKeyHandler = defineHandler({
  query: z.object({ Action: z.literal('RotateEncryptionKey'), Version: z.literal('2012-12-01') }),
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

export const getActionUpdatePartnerStatusHandler = defineHandler({
  query: z.object({
    AccountId: z
      .string()
      .regex(/^[0-9]+$/)
      .length(12),
    ClusterIdentifier: z
      .string()
      .regex(/^[a-zA-Z0-9\-]+$/)
      .max(63),
    DatabaseName: z
      .string()
      .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
      .max(127),
    PartnerName: z
      .string()
      .regex(/^[a-zA-Z0-9\-_]+$/)
      .max(255),
    Status: z.enum(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
    StatusMessage: z
      .string()
      .regex(/^[\x20-\x7E]+$/)
      .max(262144)
      .exactOptional(),
    Action: z.literal('UpdatePartnerStatus'),
    Version: z.literal('2012-12-01'),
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

export const postActionUpdatePartnerStatusHandler = defineHandler({
  query: z.object({ Action: z.literal('UpdatePartnerStatus'), Version: z.literal('2012-12-01') }),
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
