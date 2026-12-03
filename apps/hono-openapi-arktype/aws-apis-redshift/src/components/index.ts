import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string')
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'TStamp' })

export type TStamp = typeof TStampSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const RecurringChargeSchema = type({
  'RecurringChargeAmount?': type(DoubleSchema).and(
    type('unknown').describe(
      'The amount charged per the period of time specified by the recurring charge frequency.',
    ),
  ),
  'RecurringChargeFrequency?': type(StringSchema).and(
    type('unknown').describe('The frequency at which the recurring charge amount is applied.'),
  ),
})
  .describe('Describes a recurring charge.')
  .configure({ ref: 'RecurringCharge' })

export type RecurringCharge = typeof RecurringChargeSchema.infer

export const RecurringChargeListSchema = type(type(RecurringChargeSchema).and('unknown'))
  .array()
  .configure({ ref: 'RecurringChargeList' })

export type RecurringChargeList = typeof RecurringChargeListSchema.infer

export const ReservedNodeOfferingTypeSchema = type("'Regular' | 'Upgradable'").configure({
  ref: 'ReservedNodeOfferingType',
})

export type ReservedNodeOfferingType = typeof ReservedNodeOfferingTypeSchema.infer

export const ReservedNodeSchema = type({
  'ReservedNodeId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the reservation.'),
  ),
  'ReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The identifier for the reserved node offering.'),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type of the reserved node.'),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The time the reservation started. You purchase a reserved node offering for a duration. This is the start time of that duration.',
    ),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe('The duration of the node reservation in seconds.'),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe('The fixed cost Amazon Redshift charges you for this reserved node.'),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe('The hourly rate Amazon Redshift charges you for this reserved node.'),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe('The currency code for the reserved cluster.'),
  ),
  'NodeCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of reserved compute nodes.'),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The state of the reserved compute node.</p> <p>Possible Values:</p> <ul> <li> <p>pending-payment-This reserved node has recently been purchased, and the sale has been approved, but payment has not yet been confirmed.</p> </li> <li> <p>active-This reserved node is owned by the caller and is available for use.</p> </li> <li> <p>payment-failed-Payment failed for the purchase attempt.</p> </li> <li> <p>retired-The reserved node is no longer available. </p> </li> <li> <p>exchanging-The owner is exchanging the reserved node for another reserved node.</p> </li> </ul>',
    ),
  ),
  'OfferingType?': type(StringSchema).and(
    type('unknown').describe(
      'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
    ),
  ),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe('The recurring charges for the reserved node.'),
  ),
  'ReservedNodeOfferingType?': type(ReservedNodeOfferingTypeSchema).and(
    type('unknown').describe('<p/>'),
  ),
})
  .describe(
    'Describes a reserved node. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. ',
  )
  .configure({ ref: 'ReservedNode' })

export type ReservedNode = typeof ReservedNodeSchema.infer

export const AcceptReservedNodeExchangeOutputMessageSchema = type({
  'ExchangedReservedNode?': type(ReservedNodeSchema).and(type('unknown').describe('<p/>')),
}).configure({ ref: 'AcceptReservedNodeExchangeOutputMessage' })

export type AcceptReservedNodeExchangeOutputMessage =
  typeof AcceptReservedNodeExchangeOutputMessageSchema.infer

export const ReservedNodeNotFoundFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeNotFoundFault',
})

export type ReservedNodeNotFoundFault = typeof ReservedNodeNotFoundFaultSchema.infer

export const InvalidReservedNodeStateFaultSchema = type('unknown').configure({
  ref: 'InvalidReservedNodeStateFault',
})

export type InvalidReservedNodeStateFault = typeof InvalidReservedNodeStateFaultSchema.infer

export const ReservedNodeAlreadyMigratedFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeAlreadyMigratedFault',
})

export type ReservedNodeAlreadyMigratedFault = typeof ReservedNodeAlreadyMigratedFaultSchema.infer

export const ReservedNodeOfferingNotFoundFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeOfferingNotFoundFault',
})

export type ReservedNodeOfferingNotFoundFault = typeof ReservedNodeOfferingNotFoundFaultSchema.infer

export const UnsupportedOperationFaultSchema = type('unknown').configure({
  ref: 'UnsupportedOperationFault',
})

export type UnsupportedOperationFault = typeof UnsupportedOperationFaultSchema.infer

export const DependentServiceUnavailableFaultSchema = type('unknown').configure({
  ref: 'DependentServiceUnavailableFault',
})

export type DependentServiceUnavailableFault = typeof DependentServiceUnavailableFaultSchema.infer

export const ReservedNodeAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeAlreadyExistsFault',
})

export type ReservedNodeAlreadyExistsFault = typeof ReservedNodeAlreadyExistsFaultSchema.infer

export const PartnerIntegrationDatabaseNameSchema = type('string')
  .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
  .configure({ ref: 'PartnerIntegrationDatabaseName' })

export type PartnerIntegrationDatabaseName = typeof PartnerIntegrationDatabaseNameSchema.infer

export const PartnerIntegrationPartnerNameSchema = type('string')
  .and(/^[a-zA-Z0-9\-_]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'PartnerIntegrationPartnerName' })

export type PartnerIntegrationPartnerName = typeof PartnerIntegrationPartnerNameSchema.infer

export const PartnerIntegrationOutputMessageSchema = type({
  'DatabaseName?': type(PartnerIntegrationDatabaseNameSchema).and(
    type('unknown').describe('The name of the database that receives data from the partner.'),
  ),
  'PartnerName?': type(PartnerIntegrationPartnerNameSchema).and(
    type('unknown').describe('The name of the partner that is authorized to send data.'),
  ),
}).configure({ ref: 'PartnerIntegrationOutputMessage' })

export type PartnerIntegrationOutputMessage = typeof PartnerIntegrationOutputMessageSchema.infer

export const PartnerNotFoundFaultSchema = type('unknown').configure({ ref: 'PartnerNotFoundFault' })

export type PartnerNotFoundFault = typeof PartnerNotFoundFaultSchema.infer

export const ClusterNotFoundFaultSchema = type('unknown').configure({ ref: 'ClusterNotFoundFault' })

export type ClusterNotFoundFault = typeof ClusterNotFoundFaultSchema.infer

export const UnauthorizedPartnerIntegrationFaultSchema = type('unknown').configure({
  ref: 'UnauthorizedPartnerIntegrationFault',
})

export type UnauthorizedPartnerIntegrationFault =
  typeof UnauthorizedPartnerIntegrationFaultSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const DataShareStatusSchema = type(
  "'ACTIVE' | 'PENDING_AUTHORIZATION' | 'AUTHORIZED' | 'DEAUTHORIZED' | 'REJECTED' | 'AVAILABLE'",
).configure({ ref: 'DataShareStatus' })

export type DataShareStatus = typeof DataShareStatusSchema.infer

export const DataShareAssociationSchema = type({
  'ConsumerIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the consumer accounts that have an association with a producer datashare.',
    ),
  ),
  'Status?': type(DataShareStatusSchema).and(
    type('unknown').describe('The status of the datashare that is associated.'),
  ),
  'ConsumerRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region of the consumer accounts that have an association with a producer datashare.',
    ),
  ),
  'CreatedDate?': type(TStampSchema).and(
    type('unknown').describe('The creation date of the datashare that is associated.'),
  ),
  'StatusChangeDate?': type(TStampSchema).and(
    type('unknown').describe('The status change data of the datashare that is associated.'),
  ),
})
  .describe('The association of a datashare from a producer account with a data consumer. ')
  .configure({ ref: 'DataShareAssociation' })

export type DataShareAssociation = typeof DataShareAssociationSchema.infer

export const DataShareAssociationListSchema = type(DataShareAssociationSchema)
  .array()
  .configure({ ref: 'DataShareAssociationList' })

export type DataShareAssociationList = typeof DataShareAssociationListSchema.infer

export const DataShareSchema = type({
  'DataShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that references the datashare that is owned by a specific namespace of the producer cluster. A datashare ARN is in the <code>arn:aws:redshift:{region}:{account-id}:{datashare}:{namespace-guid}/{datashare-name}</code> format.',
    ),
  ),
  'ProducerArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the producer.'),
  ),
  'AllowPubliclyAccessibleConsumers?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that specifies whether the datashare can be shared to a publicly accessible cluster.',
    ),
  ),
  'DataShareAssociations?': type(DataShareAssociationListSchema).and(
    type('unknown').describe(
      'A value that specifies when the datashare has an association between producer and data consumers.',
    ),
  ),
  'ManagedBy?': type(StringSchema).and(
    type('unknown').describe('The identifier of a datashare to show its managing entity.'),
  ),
}).configure({ ref: 'DataShare' })

export type DataShare = typeof DataShareSchema.infer

export const InvalidDataShareFaultSchema = type('unknown').configure({
  ref: 'InvalidDataShareFault',
})

export type InvalidDataShareFault = typeof InvalidDataShareFaultSchema.infer

export const InvalidNamespaceFaultSchema = type('unknown').configure({
  ref: 'InvalidNamespaceFault',
})

export type InvalidNamespaceFault = typeof InvalidNamespaceFaultSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe('The key, or name, for the resource tag.'),
  ),
  'Value?': type(StringSchema).and(type('unknown').describe('The value for the resource tag.')),
})
  .describe('A tag consisting of a name/value pair for a resource.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).and('unknown'))
  .array()
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const EC2SecurityGroupSchema = type({
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the EC2 security group.'),
  ),
  'EC2SecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the EC2 Security Group.'),
  ),
  'EC2SecurityGroupOwnerId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the EC2 security group.'),
  ),
})
  .describe('Describes an Amazon EC2 security group.')
  .configure({ ref: 'EC2SecurityGroup' })

export type EC2SecurityGroup = typeof EC2SecurityGroupSchema.infer

export const EC2SecurityGroupListSchema = type(type(EC2SecurityGroupSchema).and('unknown'))
  .array()
  .configure({ ref: 'EC2SecurityGroupList' })

export type EC2SecurityGroupList = typeof EC2SecurityGroupListSchema.infer

export const IPRangeSchema = type({
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the IP range, for example, "authorized".'),
  ),
  'CIDRIP?': type(StringSchema).and(
    type('unknown').describe('The IP range in Classless Inter-Domain Routing (CIDR) notation.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The list of tags for the IP range.')),
})
  .describe('Describes an IP range used in a security group.')
  .configure({ ref: 'IPRange' })

export type IPRange = typeof IPRangeSchema.infer

export const IPRangeListSchema = type(type(IPRangeSchema).and('unknown'))
  .array()
  .configure({ ref: 'IPRangeList' })

export type IPRangeList = typeof IPRangeListSchema.infer

export const ClusterSecurityGroupSchema = type({
  'ClusterSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster security group to which the operation was applied.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the security group.'),
  ),
  'EC2SecurityGroups?': type(EC2SecurityGroupListSchema).and(
    type('unknown').describe(
      'A list of EC2 security groups that are permitted to access clusters associated with this cluster security group.',
    ),
  ),
  'IPRanges?': type(IPRangeListSchema).and(
    type('unknown').describe(
      'A list of IP ranges (CIDR blocks) that are permitted to access clusters associated with this cluster security group.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the cluster security group.'),
  ),
})
  .describe('Describes a security group.')
  .configure({ ref: 'ClusterSecurityGroup' })

export type ClusterSecurityGroup = typeof ClusterSecurityGroupSchema.infer

export const AuthorizeClusterSecurityGroupIngressResultSchema = type({
  'ClusterSecurityGroup?': ClusterSecurityGroupSchema,
}).configure({ ref: 'AuthorizeClusterSecurityGroupIngressResult' })

export type AuthorizeClusterSecurityGroupIngressResult =
  typeof AuthorizeClusterSecurityGroupIngressResultSchema.infer

export const ClusterSecurityGroupNotFoundFaultSchema = type('unknown').configure({
  ref: 'ClusterSecurityGroupNotFoundFault',
})

export type ClusterSecurityGroupNotFoundFault = typeof ClusterSecurityGroupNotFoundFaultSchema.infer

export const InvalidClusterSecurityGroupStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterSecurityGroupStateFault',
})

export type InvalidClusterSecurityGroupStateFault =
  typeof InvalidClusterSecurityGroupStateFaultSchema.infer

export const AuthorizationAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'AuthorizationAlreadyExistsFault',
})

export type AuthorizationAlreadyExistsFault = typeof AuthorizationAlreadyExistsFaultSchema.infer

export const AuthorizationQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'AuthorizationQuotaExceededFault',
})

export type AuthorizationQuotaExceededFault = typeof AuthorizationQuotaExceededFaultSchema.infer

export const AuthorizationStatusSchema = type("'Authorized' | 'Revoking'").configure({
  ref: 'AuthorizationStatus',
})

export type AuthorizationStatus = typeof AuthorizationStatusSchema.infer

export const VpcIdentifierListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'VpcIdentifierList' })

export type VpcIdentifierList = typeof VpcIdentifierListSchema.infer

export const EndpointAuthorizationSchema = type({
  'Grantor?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the cluster owner.'),
  ),
  'Grantee?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the grantee of the cluster.'),
  ),
  'ClusterIdentifier?': type(StringSchema).and(type('unknown').describe('The cluster identifier.')),
  'AuthorizeTime?': type(TStampSchema).and(
    type('unknown').describe('The time (UTC) when the authorization was created.'),
  ),
  'ClusterStatus?': type(StringSchema).and(type('unknown').describe('The status of the cluster.')),
  'Status?': type(AuthorizationStatusSchema).and(
    type('unknown').describe('The status of the authorization action.'),
  ),
  'AllowedAllVPCs?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether all VPCs in the grantee account are allowed access to the cluster.',
    ),
  ),
  'AllowedVPCs?': type(VpcIdentifierListSchema).and(
    type('unknown').describe('The VPCs allowed access to the cluster.'),
  ),
  'EndpointCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Redshift-managed VPC endpoints created for the authorization.',
    ),
  ),
})
  .describe(
    'Describes an endpoint authorization for authorizing Redshift-managed VPC endpoint access to a cluster across Amazon Web Services accounts.',
  )
  .configure({ ref: 'EndpointAuthorization' })

export type EndpointAuthorization = typeof EndpointAuthorizationSchema.infer

export const EndpointAuthorizationsPerClusterLimitExceededFaultSchema = type('unknown').configure({
  ref: 'EndpointAuthorizationsPerClusterLimitExceededFault',
})

export type EndpointAuthorizationsPerClusterLimitExceededFault =
  typeof EndpointAuthorizationsPerClusterLimitExceededFaultSchema.infer

export const EndpointAuthorizationAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'EndpointAuthorizationAlreadyExistsFault',
})

export type EndpointAuthorizationAlreadyExistsFault =
  typeof EndpointAuthorizationAlreadyExistsFaultSchema.infer

export const InvalidAuthorizationStateFaultSchema = type('unknown').configure({
  ref: 'InvalidAuthorizationStateFault',
})

export type InvalidAuthorizationStateFault = typeof InvalidAuthorizationStateFaultSchema.infer

export const InvalidClusterStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterStateFault',
})

export type InvalidClusterStateFault = typeof InvalidClusterStateFaultSchema.infer

export const AccountWithRestoreAccessSchema = type({
  'AccountId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of an Amazon Web Services account authorized to restore a snapshot.',
    ),
  ),
  'AccountAlias?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of an Amazon Web Services support account authorized to restore a snapshot. For Amazon Web Services Support, the identifier is <code>amazon-redshift-support</code>. ',
    ),
  ),
})
  .describe('Describes an Amazon Web Services account authorized to restore a snapshot.')
  .configure({ ref: 'AccountWithRestoreAccess' })

export type AccountWithRestoreAccess = typeof AccountWithRestoreAccessSchema.infer

export const AccountsWithRestoreAccessListSchema = type(
  type(AccountWithRestoreAccessSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'AccountsWithRestoreAccessList' })

export type AccountsWithRestoreAccessList = typeof AccountsWithRestoreAccessListSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const RestorableNodeTypeListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'RestorableNodeTypeList' })

export type RestorableNodeTypeList = typeof RestorableNodeTypeListSchema.infer

export const IntegerOptionalSchema = type('number.integer').configure({ ref: 'IntegerOptional' })

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const SnapshotSchema = type({
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe('The snapshot identifier that is provided in the request.'),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster for which the snapshot was taken.'),
  ),
  'SnapshotCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The time (in UTC format) when Amazon Redshift began the snapshot. A snapshot contains a copy of the cluster data as of this exact time.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The snapshot status. The value of the status depends on the API operation used: </p> <ul> <li> <p> <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> returns status as "creating". </p> </li> <li> <p> <a>DescribeClusterSnapshots</a> returns status as "creating", "available", "final snapshot", or "failed".</p> </li> <li> <p> <a>DeleteClusterSnapshot</a> returns status as "deleted".</p> </li> </ul>',
    ),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port that the cluster is listening on.'),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone in which the cluster was created.'),
  ),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The time (UTC) when the cluster was originally created.'),
  ),
  'MasterUsername?': type(StringSchema).and(
    type('unknown').describe('The admin user name for the cluster.'),
  ),
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version ID of the Amazon Redshift engine that is running on the cluster.',
    ),
  ),
  'EngineFullVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The cluster version of the cluster used to create the snapshot. For example, 1.0.15503. ',
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe(
      'The snapshot type. Snapshots created using <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> are of type "manual". ',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type of the nodes in the cluster.'),
  ),
  'NumberOfNodes?': type(IntegerSchema).and(
    type('unknown').describe('The number of nodes in the cluster.'),
  ),
  'DBName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the database that was created when the cluster was created.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The VPC identifier of the cluster if the snapshot is from a cluster in a VPC. Otherwise, this field is not in the output.',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the data in the snapshot is encrypted at rest.',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key ID of the encryption key that was used to encrypt data in the cluster from which the snapshot was taken.',
    ),
  ),
  'EncryptedWithHSM?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean that indicates whether the snapshot data is encrypted using the HSM keys of the source cluster. <code>true</code> indicates that the data is encrypted using HSM keys.',
    ),
  ),
  'AccountsWithRestoreAccess?': type(AccountsWithRestoreAccessListSchema).and(
    type('unknown').describe(
      'A list of the Amazon Web Services accounts authorized to restore the snapshot. Returns <code>null</code> if no accounts are authorized. Visible only to the snapshot owner. ',
    ),
  ),
  'OwnerAccount?': type(StringSchema).and(
    type('unknown').describe(
      'For manual snapshots, the Amazon Web Services account used to create or copy the snapshot. For automatic snapshots, the owner of the cluster. The owner can perform all snapshot actions, such as sharing a manual snapshot.',
    ),
  ),
  'TotalBackupSizeInMegaBytes?': type(DoubleSchema).and(
    type('unknown').describe(
      'The size of the complete set of backup data that would be used to restore the cluster.',
    ),
  ),
  'ActualIncrementalBackupSizeInMegaBytes?': type(DoubleSchema).and(
    type('unknown').describe('The size of the incremental backup.'),
  ),
  'BackupProgressInMegaBytes?': type(DoubleSchema).and(
    type('unknown').describe(
      'The number of megabytes that have been transferred to the snapshot backup.',
    ),
  ),
  'CurrentBackupRateInMegaBytesPerSecond?': type(DoubleSchema).and(
    type('unknown').describe(
      'The number of megabytes per second being transferred to the snapshot backup. Returns <code>0</code> for a completed backup. ',
    ),
  ),
  'EstimatedSecondsToCompletion?': type(LongSchema).and(
    type('unknown').describe(
      'The estimate of the time remaining before the snapshot backup will complete. Returns <code>0</code> for a completed backup. ',
    ),
  ),
  'ElapsedTimeInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time an in-progress snapshot backup has been running, or the amount of time it took a completed backup to finish.',
    ),
  ),
  'SourceRegion?': type(StringSchema).and(
    type('unknown').describe('The source region from which the snapshot was copied.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the cluster snapshot.'),
  ),
  'RestorableNodeTypes?': type(RestorableNodeTypeListSchema).and(
    type('unknown').describe(
      'The list of node types that this cluster snapshot is able to restore into.',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe('The name of the maintenance track for the snapshot.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
    ),
  ),
  'ManualSnapshotRemainingDays?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of days until a manual snapshot will pass its retention period.',
    ),
  ),
  'SnapshotRetentionStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'A timestamp representing the start of the retention period for the snapshot.',
    ),
  ),
})
  .describe('Describes a snapshot.')
  .configure({ ref: 'Snapshot' })

export type Snapshot = typeof SnapshotSchema.infer

export const AuthorizeSnapshotAccessResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'AuthorizeSnapshotAccessResult',
})

export type AuthorizeSnapshotAccessResult = typeof AuthorizeSnapshotAccessResultSchema.infer

export const ClusterSnapshotNotFoundFaultSchema = type('unknown').configure({
  ref: 'ClusterSnapshotNotFoundFault',
})

export type ClusterSnapshotNotFoundFault = typeof ClusterSnapshotNotFoundFaultSchema.infer

export const DependentServiceRequestThrottlingFaultSchema = type('unknown').configure({
  ref: 'DependentServiceRequestThrottlingFault',
})

export type DependentServiceRequestThrottlingFault =
  typeof DependentServiceRequestThrottlingFaultSchema.infer

export const InvalidClusterSnapshotStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterSnapshotStateFault',
})

export type InvalidClusterSnapshotStateFault = typeof InvalidClusterSnapshotStateFaultSchema.infer

export const LimitExceededFaultSchema = type('unknown').configure({ ref: 'LimitExceededFault' })

export type LimitExceededFault = typeof LimitExceededFaultSchema.infer

export const SnapshotIdentifierListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'SnapshotIdentifierList' })

export type SnapshotIdentifierList = typeof SnapshotIdentifierListSchema.infer

export const SnapshotErrorMessageSchema = type({
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the snapshot returning the error.'),
  ),
  'SnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the cluster.'),
  ),
  'FailureCode?': type(StringSchema).and(
    type('unknown').describe('The failure code for the error.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe('The text message describing the error.'),
  ),
})
  .describe('Describes the errors returned by a snapshot.')
  .configure({ ref: 'SnapshotErrorMessage' })

export type SnapshotErrorMessage = typeof SnapshotErrorMessageSchema.infer

export const BatchSnapshotOperationErrorListSchema = type(
  type(SnapshotErrorMessageSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'BatchSnapshotOperationErrorList' })

export type BatchSnapshotOperationErrorList = typeof BatchSnapshotOperationErrorListSchema.infer

export const BatchDeleteClusterSnapshotsResultSchema = type({
  'Resources?': type(SnapshotIdentifierListSchema).and(
    type('unknown').describe('A list of the snapshot identifiers that were deleted. '),
  ),
  'Errors?': type(BatchSnapshotOperationErrorListSchema).and(
    type('unknown').describe('A list of any errors returned.'),
  ),
}).configure({ ref: 'BatchDeleteClusterSnapshotsResult' })

export type BatchDeleteClusterSnapshotsResult = typeof BatchDeleteClusterSnapshotsResultSchema.infer

export const DeleteClusterSnapshotMessageSchema = type({
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the manual snapshot to be deleted.</p> <p>Constraints: Must be the name of an existing snapshot that is in the <code>available</code>, <code>failed</code>, or <code>cancelled</code> state.</p>',
    ),
  ),
  'SnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints: Must be the name of valid cluster.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteClusterSnapshotMessage' })

export type DeleteClusterSnapshotMessage = typeof DeleteClusterSnapshotMessageSchema.infer

export const BatchDeleteRequestSizeExceededFaultSchema = type('unknown').configure({
  ref: 'BatchDeleteRequestSizeExceededFault',
})

export type BatchDeleteRequestSizeExceededFault =
  typeof BatchDeleteRequestSizeExceededFaultSchema.infer

export const BatchSnapshotOperationErrorsSchema = type(
  type(SnapshotErrorMessageSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'BatchSnapshotOperationErrors' })

export type BatchSnapshotOperationErrors = typeof BatchSnapshotOperationErrorsSchema.infer

export const BatchModifyClusterSnapshotsOutputMessageSchema = type({
  'Resources?': type(SnapshotIdentifierListSchema).and(
    type('unknown').describe('A list of the snapshots that were modified.'),
  ),
  'Errors?': type(BatchSnapshotOperationErrorsSchema).and(
    type('unknown').describe('A list of any errors returned.'),
  ),
}).configure({ ref: 'BatchModifyClusterSnapshotsOutputMessage' })

export type BatchModifyClusterSnapshotsOutputMessage =
  typeof BatchModifyClusterSnapshotsOutputMessageSchema.infer

export const InvalidRetentionPeriodFaultSchema = type('unknown').configure({
  ref: 'InvalidRetentionPeriodFault',
})

export type InvalidRetentionPeriodFault = typeof InvalidRetentionPeriodFaultSchema.infer

export const BatchModifyClusterSnapshotsLimitExceededFaultSchema = type('unknown').configure({
  ref: 'BatchModifyClusterSnapshotsLimitExceededFault',
})

export type BatchModifyClusterSnapshotsLimitExceededFault =
  typeof BatchModifyClusterSnapshotsLimitExceededFaultSchema.infer

export const ImportTablesCompletedSchema = type(StringSchema)
  .array()
  .configure({ ref: 'ImportTablesCompleted' })

export type ImportTablesCompleted = typeof ImportTablesCompletedSchema.infer

export const ImportTablesInProgressSchema = type(StringSchema)
  .array()
  .configure({ ref: 'ImportTablesInProgress' })

export type ImportTablesInProgress = typeof ImportTablesInProgressSchema.infer

export const ImportTablesNotStartedSchema = type(StringSchema)
  .array()
  .configure({ ref: 'ImportTablesNotStarted' })

export type ImportTablesNotStarted = typeof ImportTablesNotStartedSchema.infer

export const DoubleOptionalSchema = type('number').configure({ ref: 'DoubleOptional' })

export type DoubleOptional = typeof DoubleOptionalSchema.infer

export const LongOptionalSchema = type('number.integer').configure({ ref: 'LongOptional' })

export type LongOptional = typeof LongOptionalSchema.infer

export const ResizeProgressMessageSchema = type({
  'TargetNodeType?': type(StringSchema).and(
    type('unknown').describe(
      'The node type that the cluster will have after the resize operation is complete.',
    ),
  ),
  'TargetNumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of nodes that the cluster will have after the resize operation is complete.',
    ),
  ),
  'TargetClusterType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The cluster type after the resize operation is complete.</p> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p>',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the resize operation.</p> <p>Valid Values: <code>NONE</code> | <code>IN_PROGRESS</code> | <code>FAILED</code> | <code>SUCCEEDED</code> | <code>CANCELLING</code> </p>',
    ),
  ),
  'ImportTablesCompleted?': type(ImportTablesCompletedSchema).and(
    type('unknown').describe(
      '<p>The names of tables that have been completely imported .</p> <p>Valid Values: List of table names.</p>',
    ),
  ),
  'ImportTablesInProgress?': type(ImportTablesInProgressSchema).and(
    type('unknown').describe(
      '<p>The names of tables that are being currently imported.</p> <p>Valid Values: List of table names.</p>',
    ),
  ),
  'ImportTablesNotStarted?': type(ImportTablesNotStartedSchema).and(
    type('unknown').describe(
      '<p>The names of tables that have not been yet imported.</p> <p>Valid Values: List of table names</p>',
    ),
  ),
  'AvgResizeRateInMegaBytesPerSecond?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The average rate of the resize operation over the last few minutes, measured in megabytes per second. After the resize operation completes, this value shows the average rate of the entire resize operation.',
    ),
  ),
  'TotalResizeDataInMegaBytes?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The estimated total amount of data, in megabytes, on the cluster before the resize operation began.',
    ),
  ),
  'ProgressInMegaBytes?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'While the resize operation is in progress, this value shows the current amount of data, in megabytes, that has been processed so far. When the resize operation is complete, this value shows the total amount of data, in megabytes, on the cluster, which may be more or less than TotalResizeDataInMegaBytes (the estimated total amount of data before resize).',
    ),
  ),
  'ElapsedTimeInSeconds?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The amount of seconds that have elapsed since the resize operation began. After the resize operation completes, this value shows the total actual time, in seconds, for the resize operation.',
    ),
  ),
  'EstimatedTimeToCompletionInSeconds?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The estimated time remaining, in seconds, until the resize operation is complete. This value is calculated based on the average resize rate and the estimated amount of data remaining to be processed. Once the resize operation is complete, this value will be 0.',
    ),
  ),
  'ResizeType?': type(StringSchema).and(
    type('unknown').describe(
      'An enum with possible values of <code>ClassicResize</code> and <code>ElasticResize</code>. These values describe the type of resize operation being performed. ',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'An optional string to provide additional details about the resize action.',
    ),
  ),
  'TargetEncryptionType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of encryption for the cluster after the resize is complete.</p> <p>Possible values are <code>KMS</code> and <code>None</code>. </p>',
    ),
  ),
  'DataTransferProgressPercent?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The percent of data transferred from source cluster to target cluster.',
    ),
  ),
})
  .describe('Describes the result of a cluster resize operation.')
  .configure({ ref: 'ResizeProgressMessage' })

export type ResizeProgressMessage = typeof ResizeProgressMessageSchema.infer

export const ResizeNotFoundFaultSchema = type('unknown').configure({ ref: 'ResizeNotFoundFault' })

export type ResizeNotFoundFault = typeof ResizeNotFoundFaultSchema.infer

export const CopyClusterSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'CopyClusterSnapshotResult',
})

export type CopyClusterSnapshotResult = typeof CopyClusterSnapshotResultSchema.infer

export const ClusterSnapshotAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ClusterSnapshotAlreadyExistsFault',
})

export type ClusterSnapshotAlreadyExistsFault = typeof ClusterSnapshotAlreadyExistsFaultSchema.infer

export const ClusterSnapshotQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterSnapshotQuotaExceededFault',
})

export type ClusterSnapshotQuotaExceededFault = typeof ClusterSnapshotQuotaExceededFaultSchema.infer

export const AuthenticationProfileNameStringSchema = type('string')
  .and(/^[a-zA-Z0-9\-]+$/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'AuthenticationProfileNameString' })

export type AuthenticationProfileNameString = typeof AuthenticationProfileNameStringSchema.infer

export const CreateAuthenticationProfileResultSchema = type({
  'AuthenticationProfileName?': type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile that was created.'),
  ),
  'AuthenticationProfileContent?': type(StringSchema).and(
    type('unknown').describe('The content of the authentication profile in JSON format.'),
  ),
}).configure({ ref: 'CreateAuthenticationProfileResult' })

export type CreateAuthenticationProfileResult = typeof CreateAuthenticationProfileResultSchema.infer

export const AuthenticationProfileAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'AuthenticationProfileAlreadyExistsFault',
})

export type AuthenticationProfileAlreadyExistsFault =
  typeof AuthenticationProfileAlreadyExistsFaultSchema.infer

export const AuthenticationProfileQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'AuthenticationProfileQuotaExceededFault',
})

export type AuthenticationProfileQuotaExceededFault =
  typeof AuthenticationProfileQuotaExceededFaultSchema.infer

export const InvalidAuthenticationProfileRequestFaultSchema = type('unknown').configure({
  ref: 'InvalidAuthenticationProfileRequestFault',
})

export type InvalidAuthenticationProfileRequestFault =
  typeof InvalidAuthenticationProfileRequestFaultSchema.infer

export const NetworkInterfaceSchema = type({
  'NetworkInterfaceId?': type(StringSchema).and(
    type('unknown').describe('The network interface identifier. '),
  ),
  'SubnetId?': type(StringSchema).and(type('unknown').describe('The subnet identifier. ')),
  'PrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe('The IPv4 address of the network interface within the subnet. '),
  ),
  'AvailabilityZone?': type(StringSchema).and(type('unknown').describe('The Availability Zone. ')),
})
  .describe('Describes a network interface. ')
  .configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfaceListSchema = type(type(NetworkInterfaceSchema).and('unknown'))
  .array()
  .configure({ ref: 'NetworkInterfaceList' })

export type NetworkInterfaceList = typeof NetworkInterfaceListSchema.infer

export const VpcEndpointSchema = type({
  'VpcEndpointId?': type(StringSchema).and(
    type('unknown').describe(
      'The connection endpoint ID for connecting an Amazon Redshift cluster through the proxy.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The VPC identifier that the endpoint is associated. '),
  ),
  'NetworkInterfaces?': type(NetworkInterfaceListSchema).and(
    type('unknown').describe(
      'One or more network interfaces of the endpoint. Also known as an interface endpoint. ',
    ),
  ),
})
  .describe(
    'The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.',
  )
  .configure({ ref: 'VpcEndpoint' })

export type VpcEndpoint = typeof VpcEndpointSchema.infer

export const VpcEndpointsListSchema = type(type(VpcEndpointSchema).and('unknown'))
  .array()
  .configure({ ref: 'VpcEndpointsList' })

export type VpcEndpointsList = typeof VpcEndpointsListSchema.infer

export const EndpointSchema = type({
  'Address?': type(StringSchema).and(type('unknown').describe('The DNS address of the Cluster.')),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port that the database engine is listening on.'),
  ),
  'VpcEndpoints?': type(VpcEndpointsListSchema).and(
    type('unknown').describe('Describes a connection endpoint.'),
  ),
})
  .describe('Describes a connection endpoint.')
  .configure({ ref: 'Endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const ClusterSecurityGroupMembershipSchema = type({
  'ClusterSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the cluster security group.'),
  ),
})
  .describe('Describes a cluster security group.')
  .configure({ ref: 'ClusterSecurityGroupMembership' })

export type ClusterSecurityGroupMembership = typeof ClusterSecurityGroupMembershipSchema.infer

export const ClusterSecurityGroupMembershipListSchema = type(
  type(ClusterSecurityGroupMembershipSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'ClusterSecurityGroupMembershipList' })

export type ClusterSecurityGroupMembershipList =
  typeof ClusterSecurityGroupMembershipListSchema.infer

export const VpcSecurityGroupMembershipSchema = type({
  'VpcSecurityGroupId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the VPC security group.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the VPC security group.'),
  ),
})
  .describe('Describes the members of a VPC security group.')
  .configure({ ref: 'VpcSecurityGroupMembership' })

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembershipSchema.infer

export const VpcSecurityGroupMembershipListSchema = type(
  type(VpcSecurityGroupMembershipSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'VpcSecurityGroupMembershipList' })

export type VpcSecurityGroupMembershipList = typeof VpcSecurityGroupMembershipListSchema.infer

export const ClusterParameterStatusSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterApplyStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the parameter that indicates whether the parameter is in sync with the database, waiting for a cluster reboot, or encountered an error when being applied.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The parameter value is in sync with the database.</p> </li> <li> <p> <code>pending-reboot</code>: The parameter value will be applied after the cluster reboots.</p> </li> <li> <p> <code>applying</code>: The parameter value is being applied to the database.</p> </li> <li> <p> <code>invalid-parameter</code>: Cannot apply the parameter value because it has an invalid value or syntax.</p> </li> <li> <p> <code>apply-deferred</code>: The parameter contains static property changes. The changes are deferred until the cluster reboots.</p> </li> <li> <p> <code>apply-error</code>: Cannot connect to the cluster. The parameter change will be applied after the cluster reboots.</p> </li> <li> <p> <code>unknown-error</code>: Cannot apply the parameter change right now. The change will be applied after the cluster reboots.</p> </li> </ul>',
    ),
  ),
  'ParameterApplyErrorDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The error that prevented the parameter from being applied to the database.',
    ),
  ),
})
  .describe('Describes the status of a parameter group.')
  .configure({ ref: 'ClusterParameterStatus' })

export type ClusterParameterStatus = typeof ClusterParameterStatusSchema.infer

export const ClusterParameterStatusListSchema = type(ClusterParameterStatusSchema)
  .array()
  .configure({ ref: 'ClusterParameterStatusList' })

export type ClusterParameterStatusList = typeof ClusterParameterStatusListSchema.infer

export const ClusterParameterGroupStatusSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group.'),
  ),
  'ParameterApplyStatus?': type(StringSchema).and(
    type('unknown').describe('The status of parameter updates.'),
  ),
  'ClusterParameterStatusList?': type(ClusterParameterStatusListSchema).and(
    type('unknown').describe(
      '<p>The list of parameter statuses.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    ),
  ),
})
  .describe('Describes the status of a parameter group.')
  .configure({ ref: 'ClusterParameterGroupStatus' })

export type ClusterParameterGroupStatus = typeof ClusterParameterGroupStatusSchema.infer

export const ClusterParameterGroupStatusListSchema = type(
  type(ClusterParameterGroupStatusSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'ClusterParameterGroupStatusList' })

export type ClusterParameterGroupStatusList = typeof ClusterParameterGroupStatusListSchema.infer

export const BooleanOptionalSchema = type('boolean').configure({ ref: 'BooleanOptional' })

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const PendingModifiedValuesSchema = type({
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe(
      'The pending or in-progress change of the admin user password for the cluster.',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe("The pending or in-progress change of the cluster's node type."),
  ),
  'NumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The pending or in-progress change of the number of nodes in the cluster.',
    ),
  ),
  'ClusterType?': type(StringSchema).and(
    type('unknown').describe('The pending or in-progress change of the cluster type.'),
  ),
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe('The pending or in-progress change of the service version.'),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The pending or in-progress change of the automated snapshot retention period.',
    ),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The pending or in-progress change of the new identifier for the cluster.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The pending or in-progress change of the ability to connect to the cluster from the public network.',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the maintenance track that the cluster will change to during the next maintenance window.',
    ),
  ),
  'EncryptionType?': type(StringSchema).and(
    type('unknown').describe(
      'The encryption type for a cluster. Possible values are: KMS and None. ',
    ),
  ),
})
  .describe(
    'Describes cluster attributes that are in a pending state. A change to one or more the attributes was requested and is in progress or will be applied.',
  )
  .configure({ ref: 'PendingModifiedValues' })

export type PendingModifiedValues = typeof PendingModifiedValuesSchema.infer

export const RestoreStatusSchema = type({
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the restore action. Returns starting, restoring, completed, or failed.',
    ),
  ),
  'CurrentRestoreRateInMegaBytesPerSecond?': type(DoubleSchema).and(
    type('unknown').describe(
      'The number of megabytes per second being transferred from the backup storage. Returns the average rate for a completed backup. This field is only updated when you restore to DC2 and DS2 node types. ',
    ),
  ),
  'SnapshotSizeInMegaBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The size of the set of snapshot data used to restore the cluster. This field is only updated when you restore to DC2 and DS2 node types. ',
    ),
  ),
  'ProgressInMegaBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The number of megabytes that have been transferred from snapshot storage. This field is only updated when you restore to DC2 and DS2 node types. ',
    ),
  ),
  'ElapsedTimeInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time an in-progress restore has been running, or the amount of time it took a completed restore to finish. This field is only updated when you restore to DC2 and DS2 node types. ',
    ),
  ),
  'EstimatedTimeToCompletionInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The estimate of the time remaining before the restore will complete. Returns 0 for a completed restore. This field is only updated when you restore to DC2 and DS2 node types. ',
    ),
  ),
})
  .describe(
    'Describes the status of a cluster restore action. Returns null if the cluster was not created by restoring a snapshot.',
  )
  .configure({ ref: 'RestoreStatus' })

export type RestoreStatus = typeof RestoreStatusSchema.infer

export const DataTransferProgressSchema = type({
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the status of the cluster. While the transfer is in progress the status is <code>transferringdata</code>.',
    ),
  ),
  'CurrentRateInMegaBytesPerSecond?': type(DoubleOptionalSchema).and(
    type('unknown').describe("Describes the data transfer rate in MB's per second."),
  ),
  'TotalDataInMegaBytes?': type(LongSchema).and(
    type('unknown').describe('Describes the total amount of data to be transfered in megabytes.'),
  ),
  'DataTransferredInMegaBytes?': type(LongSchema).and(
    type('unknown').describe(
      "Describes the total amount of data that has been transfered in MB's.",
    ),
  ),
  'EstimatedTimeToCompletionInSeconds?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'Describes the estimated number of seconds remaining to complete the transfer.',
    ),
  ),
  'ElapsedTimeInSeconds?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'Describes the number of seconds that have elapsed during the data transfer.',
    ),
  ),
})
  .describe(
    'Describes the status of a cluster while it is in the process of resizing with an incremental resize.',
  )
  .configure({ ref: 'DataTransferProgress' })

export type DataTransferProgress = typeof DataTransferProgressSchema.infer

export const HsmStatusSchema = type({
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
    ),
  ),
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Reports whether the Amazon Redshift cluster has finished applying any HSM settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
    ),
  ),
})
  .describe('Describes the status of changes to HSM settings.')
  .configure({ ref: 'HsmStatus' })

export type HsmStatus = typeof HsmStatusSchema.infer

export const ClusterSnapshotCopyStatusSchema = type({
  'DestinationRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The destination region that snapshots are automatically copied to when cross-region snapshot copy is enabled.',
    ),
  ),
  'RetentionPeriod?': type(LongSchema).and(
    type('unknown').describe(
      'The number of days that automated snapshots are retained in the destination region after they are copied from a source region.',
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of days that automated snapshots are retained in the destination region after they are copied from a source region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
    ),
  ),
  'SnapshotCopyGrantName?': type(StringSchema).and(
    type('unknown').describe('The name of the snapshot copy grant.'),
  ),
})
  .describe(
    'Returns the destination region and retention period that are configured for cross-region snapshot copy.',
  )
  .configure({ ref: 'ClusterSnapshotCopyStatus' })

export type ClusterSnapshotCopyStatus = typeof ClusterSnapshotCopyStatusSchema.infer

export const ClusterNodeSchema = type({
  'NodeRole?': type(StringSchema).and(
    type('unknown').describe('Whether the node is a leader node or a compute node.'),
  ),
  'PrivateIPAddress?': type(StringSchema).and(
    type('unknown').describe('The private IP address of a node within a cluster.'),
  ),
  'PublicIPAddress?': type(StringSchema).and(
    type('unknown').describe('The public IP address of a node within a cluster.'),
  ),
})
  .describe('The identifier of a node in a cluster.')
  .configure({ ref: 'ClusterNode' })

export type ClusterNode = typeof ClusterNodeSchema.infer

export const ClusterNodesListSchema = type(ClusterNodeSchema)
  .array()
  .configure({ ref: 'ClusterNodesList' })

export type ClusterNodesList = typeof ClusterNodesListSchema.infer

export const ElasticIpStatusSchema = type({
  'ElasticIp?': type(StringSchema).and(
    type('unknown').describe('The elastic IP (EIP) address for the cluster.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the elastic IP (EIP) address.'),
  ),
})
  .describe('Describes the status of the elastic IP (EIP) address.')
  .configure({ ref: 'ElasticIpStatus' })

export type ElasticIpStatus = typeof ElasticIpStatusSchema.infer

export const ClusterIamRoleSchema = type({
  'IamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role, for example, <code>arn:aws:iam::123456789012:role/RedshiftCopyUnload</code>. ',
    ),
  ),
  'ApplyStatus?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A value that describes the status of the IAM role's association with an Amazon Redshift cluster.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The role is available for use by the cluster.</p> </li> <li> <p> <code>adding</code>: The role is in the process of being associated with the cluster.</p> </li> <li> <p> <code>removing</code>: The role is in the process of being disassociated with the cluster.</p> </li> </ul>",
    ),
  ),
})
  .describe(
    'An Identity and Access Management (IAM) role that can be used by the associated Amazon Redshift cluster to access other Amazon Web Services services.',
  )
  .configure({ ref: 'ClusterIamRole' })

export type ClusterIamRole = typeof ClusterIamRoleSchema.infer

export const ClusterIamRoleListSchema = type(type(ClusterIamRoleSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterIamRoleList' })

export type ClusterIamRoleList = typeof ClusterIamRoleListSchema.infer

export const PendingActionsListSchema = type(StringSchema)
  .array()
  .configure({ ref: 'PendingActionsList' })

export type PendingActionsList = typeof PendingActionsListSchema.infer

export const DeferredMaintenanceWindowSchema = type({
  'DeferMaintenanceIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the maintenance window.'),
  ),
  'DeferMaintenanceStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      ' A timestamp for the beginning of the time period when we defer maintenance.',
    ),
  ),
  'DeferMaintenanceEndTime?': type(TStampSchema).and(
    type('unknown').describe(
      ' A timestamp for the end of the time period when we defer maintenance.',
    ),
  ),
})
  .describe('Describes a deferred maintenance window')
  .configure({ ref: 'DeferredMaintenanceWindow' })

export type DeferredMaintenanceWindow = typeof DeferredMaintenanceWindowSchema.infer

export const DeferredMaintenanceWindowsListSchema = type(
  type(DeferredMaintenanceWindowSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'DeferredMaintenanceWindowsList' })

export type DeferredMaintenanceWindowsList = typeof DeferredMaintenanceWindowsListSchema.infer

export const ScheduleStateSchema = type("'MODIFYING' | 'ACTIVE' | 'FAILED'").configure({
  ref: 'ScheduleState',
})

export type ScheduleState = typeof ScheduleStateSchema.infer

export const ResizeInfoSchema = type({
  'ResizeType?': type(StringSchema).and(
    type('unknown').describe('Returns the value <code>ClassicResize</code>.'),
  ),
  'AllowCancelResize?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value indicating if the resize operation can be cancelled.',
    ),
  ),
})
  .describe('Describes a resize operation.')
  .configure({ ref: 'ResizeInfo' })

export type ResizeInfo = typeof ResizeInfoSchema.infer

export const AquaStatusSchema = type("'enabled' | 'disabled' | 'applying'").configure({
  ref: 'AquaStatus',
})

export type AquaStatus = typeof AquaStatusSchema.infer

export const AquaConfigurationStatusSchema = type("'enabled' | 'disabled' | 'auto'").configure({
  ref: 'AquaConfigurationStatus',
})

export type AquaConfigurationStatus = typeof AquaConfigurationStatusSchema.infer

export const AquaConfigurationSchema = type({
  'AquaStatus?': type(AquaStatusSchema).and(
    type('unknown').describe(
      'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
  'AquaConfigurationStatus?': type(AquaConfigurationStatusSchema).and(
    type('unknown').describe(
      'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
})
  .describe(
    'The operation that uses this structure is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
  )
  .configure({ ref: 'AquaConfiguration' })

export type AquaConfiguration = typeof AquaConfigurationSchema.infer

export const ReservedNodeExchangeStatusTypeSchema = type(
  "'REQUESTED' | 'PENDING' | 'IN_PROGRESS' | 'RETRYING' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'ReservedNodeExchangeStatusType' })

export type ReservedNodeExchangeStatusType = typeof ReservedNodeExchangeStatusTypeSchema.infer

export const ReservedNodeExchangeStatusSchema = type({
  'ReservedNodeExchangeRequestId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the reserved-node exchange request.'),
  ),
  'Status?': type(ReservedNodeExchangeStatusTypeSchema).and(
    type('unknown').describe(
      'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
    ),
  ),
  'RequestTime?': type(TStampSchema).and(
    type('unknown').describe(
      'A date and time that indicate when the reserved-node exchange was requested.',
    ),
  ),
  'SourceReservedNodeId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the source reserved node.'),
  ),
  'SourceReservedNodeType?': type(StringSchema).and(
    type('unknown').describe('The source reserved-node type, for example ds2.xlarge.'),
  ),
  'SourceReservedNodeCount?': type(IntegerSchema).and(
    type('unknown').describe('The source reserved-node count in the cluster.'),
  ),
  'TargetReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the target reserved node offering.'),
  ),
  'TargetReservedNodeType?': type(StringSchema).and(
    type('unknown').describe('The node type of the target reserved node, for example ra3.4xlarge.'),
  ),
  'TargetReservedNodeCount?': type(IntegerSchema).and(
    type('unknown').describe('The count of target reserved nodes in the cluster.'),
  ),
})
  .describe(
    'Reserved-node status details, such as the source reserved-node identifier, the target reserved-node identifier, the node type, the node count, and other details.',
  )
  .configure({ ref: 'ReservedNodeExchangeStatus' })

export type ReservedNodeExchangeStatus = typeof ReservedNodeExchangeStatusSchema.infer

export const ClusterSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type for the nodes in the cluster.'),
  ),
  'ClusterStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The current state of the cluster. Possible values are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>available, prep-for-resize</code> </p> </li> <li> <p> <code>available, resize-cleanup</code> </p> </li> <li> <p> <code>cancelling-resize</code> </p> </li> <li> <p> <code>creating</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>final-snapshot</code> </p> </li> <li> <p> <code>hardware-failure</code> </p> </li> <li> <p> <code>incompatible-hsm</code> </p> </li> <li> <p> <code>incompatible-network</code> </p> </li> <li> <p> <code>incompatible-parameters</code> </p> </li> <li> <p> <code>incompatible-restore</code> </p> </li> <li> <p> <code>modifying</code> </p> </li> <li> <p> <code>paused</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>renaming</code> </p> </li> <li> <p> <code>resizing</code> </p> </li> <li> <p> <code>rotating-keys</code> </p> </li> <li> <p> <code>storage-full</code> </p> </li> <li> <p> <code>updating-hsm</code> </p> </li> </ul>',
    ),
  ),
  'ClusterAvailabilityStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The availability status of the cluster for queries. Possible values are the following:</p> <ul> <li> <p>Available - The cluster is available for queries. </p> </li> <li> <p>Unavailable - The cluster is not available for queries.</p> </li> <li> <p>Maintenance - The cluster is intermittently available for queries due to maintenance activities.</p> </li> <li> <p>Modifying - The cluster is intermittently available for queries due to changes that modify the cluster.</p> </li> <li> <p>Failed - The cluster failed and is not available for queries.</p> </li> </ul>',
    ),
  ),
  'ModifyStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of a modify operation, if any, initiated for the cluster.',
    ),
  ),
  'MasterUsername?': type(StringSchema).and(
    type('unknown').describe(
      'The admin user name for the cluster. This name is used to connect to the database that is specified in the <b>DBName</b> parameter. ',
    ),
  ),
  'DBName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the initial database that was created when the cluster was created. This same name is returned for the life of the cluster. If an initial database was not specified, a database named <code>dev</code>dev was created by default. ',
    ),
  ),
  'Endpoint?': type(EndpointSchema).and(type('unknown').describe('The connection endpoint.')),
  'ClusterCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time that the cluster was created.'),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe('The number of days that automatic cluster snapshots are retained.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
    ),
  ),
  'ClusterSecurityGroups?': type(ClusterSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      '<p>A list of cluster security group that are associated with the cluster. Each security group is represented by an element that contains <code>ClusterSecurityGroup.Name</code> and <code>ClusterSecurityGroup.Status</code> subelements. </p> <p>Cluster security groups are used when the cluster is not created in an Amazon Virtual Private Cloud (VPC). Clusters that are created in a VPC use VPC security groups, which are listed by the <b>VpcSecurityGroups</b> parameter. </p>',
    ),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'A list of Amazon Virtual Private Cloud (Amazon VPC) security groups that are associated with the cluster. This parameter is returned only if the cluster is in a VPC.',
    ),
  ),
  'ClusterParameterGroups?': type(ClusterParameterGroupStatusListSchema).and(
    type('unknown').describe(
      'The list of cluster parameter groups that are associated with this cluster. Each parameter group in the list is returned with its status.',
    ),
  ),
  'ClusterSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the subnet group that is associated with the cluster. This parameter is valid only when the cluster is in a VPC.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the VPC the cluster is in, if the cluster is in a VPC.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The name of the Availability Zone in which the cluster is located.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'The weekly time range, in Universal Coordinated Time (UTC), during which system maintenance can occur.',
    ),
  ),
  'PendingModifiedValues?': type(PendingModifiedValuesSchema).and(
    type('unknown').describe(
      'A value that, if present, indicates that changes to the cluster are pending. Specific pending changes are identified by subelements.',
    ),
  ),
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version ID of the Amazon Redshift engine that is running on the cluster.',
    ),
  ),
  'AllowVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that, if <code>true</code>, indicates that major version upgrades will be applied automatically to the cluster during the maintenance window. ',
    ),
  ),
  'NumberOfNodes?': type(IntegerSchema).and(
    type('unknown').describe('The number of compute nodes in the cluster.'),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that, if <code>true</code>, indicates that the cluster can be accessed from a public network.',
    ),
  ),
  'Encrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that, if <code>true</code>, indicates that data in the cluster is encrypted at rest.',
    ),
  ),
  'RestoreStatus?': type(RestoreStatusSchema).and(
    type('unknown').describe(
      'A value that describes the status of a cluster restore action. This parameter returns null if the cluster was not created by restoring a snapshot.',
    ),
  ),
  'DataTransferProgress?': type(DataTransferProgressSchema).and(type('unknown').describe('<p/>')),
  'HsmStatus?': type(HsmStatusSchema).and(
    type('unknown').describe(
      '<p>A value that reports whether the Amazon Redshift cluster has finished applying any hardware security module (HSM) settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
    ),
  ),
  'ClusterSnapshotCopyStatus?': type(ClusterSnapshotCopyStatusSchema).and(
    type('unknown').describe(
      'A value that returns the destination region and retention period that are configured for cross-region snapshot copy.',
    ),
  ),
  'ClusterPublicKey?': type(StringSchema).and(
    type('unknown').describe('The public key for the cluster.'),
  ),
  'ClusterNodes?': type(ClusterNodesListSchema).and(
    type('unknown').describe('The nodes in the cluster.'),
  ),
  'ElasticIpStatus?': type(ElasticIpStatusSchema).and(
    type('unknown').describe('The status of the elastic IP (EIP) address.'),
  ),
  'ClusterRevisionNumber?': type(StringSchema).and(
    type('unknown').describe('The specific revision number of the database in the cluster.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The list of tags for the cluster.')),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key ID of the encryption key used to encrypt data in the cluster.',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'IamRoles?': type(ClusterIamRoleListSchema).and(
    type('unknown').describe(
      'A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.',
    ),
  ),
  'PendingActions?': type(PendingActionsListSchema).and(
    type('unknown').describe('Cluster operations that are waiting to be started.'),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe('The name of the maintenance track for the cluster.'),
  ),
  'ElasticResizeNumberOfNodeOptions?': type(StringSchema).and(
    type('unknown').describe(
      'The number of nodes that you can resize the cluster to with the elastic resize method. ',
    ),
  ),
  'DeferredMaintenanceWindows?': type(DeferredMaintenanceWindowsListSchema).and(
    type('unknown').describe(
      'Describes a group of <code>DeferredMaintenanceWindow</code> objects.',
    ),
  ),
  'SnapshotScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the cluster snapshot schedule.'),
  ),
  'SnapshotScheduleState?': type(ScheduleStateSchema).and(
    type('unknown').describe('The current state of the cluster snapshot schedule.'),
  ),
  'ExpectedNextSnapshotScheduleTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time when the next snapshot is expected to be taken for clusters with a valid snapshot schedule and backups enabled. ',
    ),
  ),
  'ExpectedNextSnapshotScheduleTimeStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The status of next expected snapshot for clusters having a valid snapshot schedule and backups enabled. Possible values are the following:</p> <ul> <li> <p>OnTrack - The next snapshot is expected to be taken on time. </p> </li> <li> <p>Pending - The next snapshot is pending to be taken. </p> </li> </ul>',
    ),
  ),
  'NextMaintenanceWindowStartTime?': type(TStampSchema).and(
    type('unknown').describe('The date and time in UTC when system maintenance can begin.'),
  ),
  'ResizeInfo?': type(ResizeInfoSchema).and(
    type('unknown').describe(
      '<p>Returns the following:</p> <ul> <li> <p>AllowCancelResize: a boolean value indicating if the resize operation can be cancelled.</p> </li> <li> <p>ResizeType: Returns ClassicResize</p> </li> </ul>',
    ),
  ),
  'AvailabilityZoneRelocationStatus?': type(StringSchema).and(
    type('unknown').describe('Describes the status of the Availability Zone relocation operation.'),
  ),
  'ClusterNamespaceArn?': type(StringSchema).and(
    type('unknown').describe('The namespace Amazon Resource Name (ARN) of the cluster.'),
  ),
  'TotalStorageCapacityInMegaBytes?': type(LongOptionalSchema).and(
    type('unknown').describe('The total storage capacity of the cluster in megabytes. '),
  ),
  'AquaConfiguration?': type(AquaConfigurationSchema).and(
    type('unknown').describe(
      'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
  'DefaultIamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role set as default for the cluster.',
    ),
  ),
  'ReservedNodeExchangeStatus?': type(ReservedNodeExchangeStatusSchema).and(
    type('unknown').describe(
      'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
    ),
  ),
})
  .describe('Describes a cluster.')
  .configure({ ref: 'Cluster' })

export type Cluster = typeof ClusterSchema.infer

export const CreateClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'CreateClusterResult',
})

export type CreateClusterResult = typeof CreateClusterResultSchema.infer

export const ClusterAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ClusterAlreadyExistsFault',
})

export type ClusterAlreadyExistsFault = typeof ClusterAlreadyExistsFaultSchema.infer

export const InsufficientClusterCapacityFaultSchema = type('unknown').configure({
  ref: 'InsufficientClusterCapacityFault',
})

export type InsufficientClusterCapacityFault = typeof InsufficientClusterCapacityFaultSchema.infer

export const ClusterParameterGroupNotFoundFaultSchema = type('unknown').configure({
  ref: 'ClusterParameterGroupNotFoundFault',
})

export type ClusterParameterGroupNotFoundFault =
  typeof ClusterParameterGroupNotFoundFaultSchema.infer

export const ClusterQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterQuotaExceededFault',
})

export type ClusterQuotaExceededFault = typeof ClusterQuotaExceededFaultSchema.infer

export const NumberOfNodesQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'NumberOfNodesQuotaExceededFault',
})

export type NumberOfNodesQuotaExceededFault = typeof NumberOfNodesQuotaExceededFaultSchema.infer

export const NumberOfNodesPerClusterLimitExceededFaultSchema = type('unknown').configure({
  ref: 'NumberOfNodesPerClusterLimitExceededFault',
})

export type NumberOfNodesPerClusterLimitExceededFault =
  typeof NumberOfNodesPerClusterLimitExceededFaultSchema.infer

export const ClusterSubnetGroupNotFoundFaultSchema = type('unknown').configure({
  ref: 'ClusterSubnetGroupNotFoundFault',
})

export type ClusterSubnetGroupNotFoundFault = typeof ClusterSubnetGroupNotFoundFaultSchema.infer

export const InvalidVPCNetworkStateFaultSchema = type('unknown').configure({
  ref: 'InvalidVPCNetworkStateFault',
})

export type InvalidVPCNetworkStateFault = typeof InvalidVPCNetworkStateFaultSchema.infer

export const InvalidClusterSubnetGroupStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterSubnetGroupStateFault',
})

export type InvalidClusterSubnetGroupStateFault =
  typeof InvalidClusterSubnetGroupStateFaultSchema.infer

export const InvalidSubnetSchema = type('unknown').configure({ ref: 'InvalidSubnet' })

export type InvalidSubnet = typeof InvalidSubnetSchema.infer

export const UnauthorizedOperationSchema = type('unknown').configure({
  ref: 'UnauthorizedOperation',
})

export type UnauthorizedOperation = typeof UnauthorizedOperationSchema.infer

export const HsmClientCertificateNotFoundFaultSchema = type('unknown').configure({
  ref: 'HsmClientCertificateNotFoundFault',
})

export type HsmClientCertificateNotFoundFault = typeof HsmClientCertificateNotFoundFaultSchema.infer

export const HsmConfigurationNotFoundFaultSchema = type('unknown').configure({
  ref: 'HsmConfigurationNotFoundFault',
})

export type HsmConfigurationNotFoundFault = typeof HsmConfigurationNotFoundFaultSchema.infer

export const InvalidElasticIpFaultSchema = type('unknown').configure({
  ref: 'InvalidElasticIpFault',
})

export type InvalidElasticIpFault = typeof InvalidElasticIpFaultSchema.infer

export const TagLimitExceededFaultSchema = type('unknown').configure({
  ref: 'TagLimitExceededFault',
})

export type TagLimitExceededFault = typeof TagLimitExceededFaultSchema.infer

export const InvalidTagFaultSchema = type('unknown').configure({ ref: 'InvalidTagFault' })

export type InvalidTagFault = typeof InvalidTagFaultSchema.infer

export const InvalidClusterTrackFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterTrackFault',
})

export type InvalidClusterTrackFault = typeof InvalidClusterTrackFaultSchema.infer

export const SnapshotScheduleNotFoundFaultSchema = type('unknown').configure({
  ref: 'SnapshotScheduleNotFoundFault',
})

export type SnapshotScheduleNotFoundFault = typeof SnapshotScheduleNotFoundFaultSchema.infer

export const ClusterParameterGroupSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group.'),
  ),
  'ParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster parameter group family that this cluster parameter group is compatible with.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the cluster parameter group.'),
  ),
})
  .describe('Describes a parameter group.')
  .configure({ ref: 'ClusterParameterGroup' })

export type ClusterParameterGroup = typeof ClusterParameterGroupSchema.infer

export const CreateClusterParameterGroupResultSchema = type({
  'ClusterParameterGroup?': ClusterParameterGroupSchema,
}).configure({ ref: 'CreateClusterParameterGroupResult' })

export type CreateClusterParameterGroupResult = typeof CreateClusterParameterGroupResultSchema.infer

export const ClusterParameterGroupQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterParameterGroupQuotaExceededFault',
})

export type ClusterParameterGroupQuotaExceededFault =
  typeof ClusterParameterGroupQuotaExceededFaultSchema.infer

export const ClusterParameterGroupAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ClusterParameterGroupAlreadyExistsFault',
})

export type ClusterParameterGroupAlreadyExistsFault =
  typeof ClusterParameterGroupAlreadyExistsFaultSchema.infer

export const CreateClusterSecurityGroupResultSchema = type({
  'ClusterSecurityGroup?': ClusterSecurityGroupSchema,
}).configure({ ref: 'CreateClusterSecurityGroupResult' })

export type CreateClusterSecurityGroupResult = typeof CreateClusterSecurityGroupResultSchema.infer

export const ClusterSecurityGroupAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ClusterSecurityGroupAlreadyExistsFault',
})

export type ClusterSecurityGroupAlreadyExistsFault =
  typeof ClusterSecurityGroupAlreadyExistsFaultSchema.infer

export const ClusterSecurityGroupQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterSecurityGroupQuotaExceededFault',
})

export type ClusterSecurityGroupQuotaExceededFault =
  typeof ClusterSecurityGroupQuotaExceededFaultSchema.infer

export const CreateClusterSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'CreateClusterSnapshotResult',
})

export type CreateClusterSnapshotResult = typeof CreateClusterSnapshotResultSchema.infer

export const SupportedPlatformSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('<p/>')),
})
  .describe('A list of supported platforms for orderable clusters.')
  .configure({ ref: 'SupportedPlatform' })

export type SupportedPlatform = typeof SupportedPlatformSchema.infer

export const SupportedPlatformsListSchema = type(type(SupportedPlatformSchema).and('unknown'))
  .array()
  .configure({ ref: 'SupportedPlatformsList' })

export type SupportedPlatformsList = typeof SupportedPlatformsListSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the availability zone.')),
  'SupportedPlatforms?': type(SupportedPlatformsListSchema).and(type('unknown').describe('<p/>')),
})
  .describe('Describes an availability zone.')
  .configure({ ref: 'AvailabilityZone' })

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the subnet.'),
  ),
  'SubnetAvailabilityZone?': type(AvailabilityZoneSchema).and(type('unknown').describe('<p/>')),
  'SubnetStatus?': type(StringSchema).and(type('unknown').describe('The status of the subnet.')),
})
  .describe('Describes a subnet.')
  .configure({ ref: 'Subnet' })

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(type(SubnetSchema).and('unknown'))
  .array()
  .configure({ ref: 'SubnetList' })

export type SubnetList = typeof SubnetListSchema.infer

export const ClusterSubnetGroupSchema = type({
  'ClusterSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster subnet group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the cluster subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The VPC ID of the cluster subnet group.'),
  ),
  'SubnetGroupStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the cluster subnet group. Possible values are <code>Complete</code>, <code>Incomplete</code> and <code>Invalid</code>. ',
    ),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe('A list of the VPC <a>Subnet</a> elements. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the cluster subnet group.'),
  ),
})
  .describe('Describes a subnet group.')
  .configure({ ref: 'ClusterSubnetGroup' })

export type ClusterSubnetGroup = typeof ClusterSubnetGroupSchema.infer

export const CreateClusterSubnetGroupResultSchema = type({
  'ClusterSubnetGroup?': ClusterSubnetGroupSchema,
}).configure({ ref: 'CreateClusterSubnetGroupResult' })

export type CreateClusterSubnetGroupResult = typeof CreateClusterSubnetGroupResultSchema.infer

export const ClusterSubnetGroupAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ClusterSubnetGroupAlreadyExistsFault',
})

export type ClusterSubnetGroupAlreadyExistsFault =
  typeof ClusterSubnetGroupAlreadyExistsFaultSchema.infer

export const ClusterSubnetGroupQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterSubnetGroupQuotaExceededFault',
})

export type ClusterSubnetGroupQuotaExceededFault =
  typeof ClusterSubnetGroupQuotaExceededFaultSchema.infer

export const ClusterSubnetQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ClusterSubnetQuotaExceededFault',
})

export type ClusterSubnetQuotaExceededFault = typeof ClusterSubnetQuotaExceededFaultSchema.infer

export const EndpointAccessSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster identifier of the cluster associated with the endpoint.'),
  ),
  'ResourceOwner?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the owner of the cluster.'),
  ),
  'SubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The subnet group name where Amazon Redshift chooses to deploy the endpoint.',
    ),
  ),
  'EndpointStatus?': type(StringSchema).and(
    type('unknown').describe('The status of the endpoint.'),
  ),
  'EndpointName?': type(StringSchema).and(type('unknown').describe('The name of the endpoint.')),
  'EndpointCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The time (UTC) that the endpoint was created.'),
  ),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port number on which the cluster accepts incoming connections.'),
  ),
  'Address?': type(StringSchema).and(type('unknown').describe('The DNS address of the endpoint.')),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe('The security groups associated with the endpoint.'),
  ),
  'VpcEndpoint?': VpcEndpointSchema,
})
  .describe('Describes a Redshift-managed VPC endpoint.')
  .configure({ ref: 'EndpointAccess' })

export type EndpointAccess = typeof EndpointAccessSchema.infer

export const AccessToClusterDeniedFaultSchema = type('unknown').configure({
  ref: 'AccessToClusterDeniedFault',
})

export type AccessToClusterDeniedFault = typeof AccessToClusterDeniedFaultSchema.infer

export const EndpointsPerClusterLimitExceededFaultSchema = type('unknown').configure({
  ref: 'EndpointsPerClusterLimitExceededFault',
})

export type EndpointsPerClusterLimitExceededFault =
  typeof EndpointsPerClusterLimitExceededFaultSchema.infer

export const EndpointsPerAuthorizationLimitExceededFaultSchema = type('unknown').configure({
  ref: 'EndpointsPerAuthorizationLimitExceededFault',
})

export type EndpointsPerAuthorizationLimitExceededFault =
  typeof EndpointsPerAuthorizationLimitExceededFaultSchema.infer

export const EndpointAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'EndpointAlreadyExistsFault',
})

export type EndpointAlreadyExistsFault = typeof EndpointAlreadyExistsFaultSchema.infer

export const SourceIdsListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'SourceIdsList' })

export type SourceIdsList = typeof SourceIdsListSchema.infer

export const EventCategoriesListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'EventCategoriesList' })

export type EventCategoriesList = typeof EventCategoriesListSchema.infer

export const EventSubscriptionSchema = type({
  'CustomerAwsId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account associated with the Amazon Redshift event notification subscription.',
    ),
  ),
  'CustSubscriptionId?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon Redshift event notification subscription.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic used by the event notification subscription.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the Amazon Redshift event notification subscription.</p> <p>Constraints:</p> <ul> <li> <p>Can be one of the following: active | no-permission | topic-not-exist</p> </li> <li> <p>The status "no-permission" indicates that Amazon Redshift no longer has permission to post to the Amazon SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p> </li> </ul>',
    ),
  ),
  'SubscriptionCreationTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time the Amazon Redshift event notification subscription was created.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The source type of the events returned by the Amazon Redshift event notification, such as cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, or scheduled-action. ',
    ),
  ),
  'SourceIdsList?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      'A list of the sources that publish events to the Amazon Redshift event notification subscription.',
    ),
  ),
  'EventCategoriesList?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      '<p>The list of Amazon Redshift event categories specified in the event notification subscription.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
    ),
  ),
  'Severity?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The event severity specified in the Amazon Redshift event notification subscription.</p> <p>Values: ERROR, INFO</p>',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether the subscription is enabled; <code>true</code> indicates that the subscription is enabled.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the event subscription.'),
  ),
})
  .describe('Describes event subscriptions.')
  .configure({ ref: 'EventSubscription' })

export type EventSubscription = typeof EventSubscriptionSchema.infer

export const CreateEventSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
}).configure({ ref: 'CreateEventSubscriptionResult' })

export type CreateEventSubscriptionResult = typeof CreateEventSubscriptionResultSchema.infer

export const EventSubscriptionQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'EventSubscriptionQuotaExceededFault',
})

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFaultSchema.infer

export const SubscriptionAlreadyExistFaultSchema = type('unknown').configure({
  ref: 'SubscriptionAlreadyExistFault',
})

export type SubscriptionAlreadyExistFault = typeof SubscriptionAlreadyExistFaultSchema.infer

export const SNSInvalidTopicFaultSchema = type('unknown').configure({ ref: 'SNSInvalidTopicFault' })

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFaultSchema.infer

export const SNSNoAuthorizationFaultSchema = type('unknown').configure({
  ref: 'SNSNoAuthorizationFault',
})

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFaultSchema.infer

export const SNSTopicArnNotFoundFaultSchema = type('unknown').configure({
  ref: 'SNSTopicArnNotFoundFault',
})

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFaultSchema.infer

export const SubscriptionEventIdNotFoundFaultSchema = type('unknown').configure({
  ref: 'SubscriptionEventIdNotFoundFault',
})

export type SubscriptionEventIdNotFoundFault = typeof SubscriptionEventIdNotFoundFaultSchema.infer

export const SubscriptionCategoryNotFoundFaultSchema = type('unknown').configure({
  ref: 'SubscriptionCategoryNotFoundFault',
})

export type SubscriptionCategoryNotFoundFault = typeof SubscriptionCategoryNotFoundFaultSchema.infer

export const SubscriptionSeverityNotFoundFaultSchema = type('unknown').configure({
  ref: 'SubscriptionSeverityNotFoundFault',
})

export type SubscriptionSeverityNotFoundFault = typeof SubscriptionSeverityNotFoundFaultSchema.infer

export const SourceNotFoundFaultSchema = type('unknown').configure({ ref: 'SourceNotFoundFault' })

export type SourceNotFoundFault = typeof SourceNotFoundFaultSchema.infer

export const HsmClientCertificateSchema = type({
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the HSM client certificate.'),
  ),
  'HsmClientCertificatePublicKey?': type(StringSchema).and(
    type('unknown').describe(
      'The public key that the Amazon Redshift cluster will use to connect to the HSM. You must register the public key in the HSM.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the HSM client certificate.'),
  ),
})
  .describe(
    'Returns information about an HSM client certificate. The certificate is stored in a secure Hardware Storage Module (HSM), and used by the Amazon Redshift cluster to encrypt data files.',
  )
  .configure({ ref: 'HsmClientCertificate' })

export type HsmClientCertificate = typeof HsmClientCertificateSchema.infer

export const CreateHsmClientCertificateResultSchema = type({
  'HsmClientCertificate?': HsmClientCertificateSchema,
}).configure({ ref: 'CreateHsmClientCertificateResult' })

export type CreateHsmClientCertificateResult = typeof CreateHsmClientCertificateResultSchema.infer

export const HsmClientCertificateAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'HsmClientCertificateAlreadyExistsFault',
})

export type HsmClientCertificateAlreadyExistsFault =
  typeof HsmClientCertificateAlreadyExistsFaultSchema.infer

export const HsmClientCertificateQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'HsmClientCertificateQuotaExceededFault',
})

export type HsmClientCertificateQuotaExceededFault =
  typeof HsmClientCertificateQuotaExceededFaultSchema.infer

export const HsmConfigurationSchema = type({
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon Redshift HSM configuration.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A text description of the HSM configuration.'),
  ),
  'HsmIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the Amazon Redshift cluster must use to access the HSM.',
    ),
  ),
  'HsmPartitionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the HSM configuration.'),
  ),
})
  .describe(
    'Returns information about an HSM configuration, which is an object that describes to Amazon Redshift clusters the information they require to connect to an HSM where they can store database encryption keys.',
  )
  .configure({ ref: 'HsmConfiguration' })

export type HsmConfiguration = typeof HsmConfigurationSchema.infer

export const CreateHsmConfigurationResultSchema = type({
  'HsmConfiguration?': HsmConfigurationSchema,
}).configure({ ref: 'CreateHsmConfigurationResult' })

export type CreateHsmConfigurationResult = typeof CreateHsmConfigurationResultSchema.infer

export const HsmConfigurationAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'HsmConfigurationAlreadyExistsFault',
})

export type HsmConfigurationAlreadyExistsFault =
  typeof HsmConfigurationAlreadyExistsFaultSchema.infer

export const HsmConfigurationQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'HsmConfigurationQuotaExceededFault',
})

export type HsmConfigurationQuotaExceededFault =
  typeof HsmConfigurationQuotaExceededFaultSchema.infer

export const ResizeClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the cluster to resize.'),
  ),
  'ClusterType?': type(StringSchema).and(
    type('unknown').describe('The new cluster type for the specified cluster.'),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe(
      "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
    ),
  ),
  'NumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
    ),
  ),
  'Classic?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
    ),
  ),
  'ReservedNodeId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the reserved node.'),
  ),
  'TargetReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the target reserved node offering.'),
  ),
})
  .describe(
    'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
  )
  .configure({ ref: 'ResizeClusterMessage' })

export type ResizeClusterMessage = typeof ResizeClusterMessageSchema.infer

export const PauseClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster to be paused.'),
  ),
})
  .describe(
    'Describes a pause cluster operation. For example, a scheduled action to run the <code>PauseCluster</code> API operation. ',
  )
  .configure({ ref: 'PauseClusterMessage' })

export type PauseClusterMessage = typeof PauseClusterMessageSchema.infer

export const ResumeClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster to be resumed.'),
  ),
})
  .describe(
    'Describes a resume cluster operation. For example, a scheduled action to run the <code>ResumeCluster</code> API operation. ',
  )
  .configure({ ref: 'ResumeClusterMessage' })

export type ResumeClusterMessage = typeof ResumeClusterMessageSchema.infer

export const ScheduledActionTypeSchema = type({
  'ResizeCluster?': type(ResizeClusterMessageSchema).and(
    type('unknown').describe('An action that runs a <code>ResizeCluster</code> API operation. '),
  ),
  'PauseCluster?': type(PauseClusterMessageSchema).and(
    type('unknown').describe('An action that runs a <code>PauseCluster</code> API operation. '),
  ),
  'ResumeCluster?': type(ResumeClusterMessageSchema).and(
    type('unknown').describe('An action that runs a <code>ResumeCluster</code> API operation. '),
  ),
})
  .describe(
    'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
  )
  .configure({ ref: 'ScheduledActionType' })

export type ScheduledActionType = typeof ScheduledActionTypeSchema.infer

export const ScheduledActionStateSchema = type("'ACTIVE' | 'DISABLED'").configure({
  ref: 'ScheduledActionState',
})

export type ScheduledActionState = typeof ScheduledActionStateSchema.infer

export const ScheduledActionTimeListSchema = type(type(TStampSchema).and('unknown'))
  .array()
  .configure({ ref: 'ScheduledActionTimeList' })

export type ScheduledActionTimeList = typeof ScheduledActionTimeListSchema.infer

export const ScheduledActionSchema = type({
  'ScheduledActionName?': type(StringSchema).and(
    type('unknown').describe('The name of the scheduled action. '),
  ),
  'TargetAction?': type(ScheduledActionTypeSchema).and(
    type('unknown').describe(
      '<p>A JSON format string of the Amazon Redshift API operation with input parameters. </p> <p>"<code>{\\"ResizeCluster\\":{\\"NodeType\\":\\"ds2.8xlarge\\",\\"ClusterIdentifier\\":\\"my-test-cluster\\",\\"NumberOfNodes\\":3}}</code>". </p>',
    ),
  ),
  'Schedule?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The schedule for a one-time (at format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour.</p> <p>Format of at expressions is "<code>at(yyyy-mm-ddThh:mm:ss)</code>". For example, "<code>at(2016-03-04T17:27:00)</code>".</p> <p>Format of cron expressions is "<code>cron(Minutes Hours Day-of-month Month Day-of-week Year)</code>". For example, "<code>cron(0 10 ? * MON *)</code>". For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p>',
    ),
  ),
  'IamRole?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
    ),
  ),
  'ScheduledActionDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the scheduled action. '),
  ),
  'State?': type(ScheduledActionStateSchema).and(
    type('unknown').describe(
      'The state of the scheduled action. For example, <code>DISABLED</code>. ',
    ),
  ),
  'NextInvocations?': type(ScheduledActionTimeListSchema).and(
    type('unknown').describe('List of times when the scheduled action will run. '),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger. ',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger. ',
    ),
  ),
})
  .describe(
    'Describes a scheduled action. You can use a scheduled action to trigger some Amazon Redshift API operations on a schedule. For information about which API operations can be scheduled, see <a>ScheduledActionType</a>. ',
  )
  .configure({ ref: 'ScheduledAction' })

export type ScheduledAction = typeof ScheduledActionSchema.infer

export const ScheduledActionAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'ScheduledActionAlreadyExistsFault',
})

export type ScheduledActionAlreadyExistsFault = typeof ScheduledActionAlreadyExistsFaultSchema.infer

export const ScheduledActionQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ScheduledActionQuotaExceededFault',
})

export type ScheduledActionQuotaExceededFault = typeof ScheduledActionQuotaExceededFaultSchema.infer

export const ScheduledActionTypeUnsupportedFaultSchema = type('unknown').configure({
  ref: 'ScheduledActionTypeUnsupportedFault',
})

export type ScheduledActionTypeUnsupportedFault =
  typeof ScheduledActionTypeUnsupportedFaultSchema.infer

export const InvalidScheduleFaultSchema = type('unknown').configure({ ref: 'InvalidScheduleFault' })

export type InvalidScheduleFault = typeof InvalidScheduleFaultSchema.infer

export const InvalidScheduledActionFaultSchema = type('unknown').configure({
  ref: 'InvalidScheduledActionFault',
})

export type InvalidScheduledActionFault = typeof InvalidScheduledActionFaultSchema.infer

export const SnapshotCopyGrantSchema = type({
  'SnapshotCopyGrantName?': type(StringSchema).and(
    type('unknown').describe('The name of the snapshot copy grant.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the encrypted symmetric key in Amazon Web Services KMS to which Amazon Redshift is granted permission.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe(
    '<p>The snapshot copy grant that grants Amazon Redshift permission to encrypt copied snapshots with the specified encrypted symmetric key from Amazon Web Services KMS in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
  )
  .configure({ ref: 'SnapshotCopyGrant' })

export type SnapshotCopyGrant = typeof SnapshotCopyGrantSchema.infer

export const CreateSnapshotCopyGrantResultSchema = type({
  'SnapshotCopyGrant?': SnapshotCopyGrantSchema,
}).configure({ ref: 'CreateSnapshotCopyGrantResult' })

export type CreateSnapshotCopyGrantResult = typeof CreateSnapshotCopyGrantResultSchema.infer

export const SnapshotCopyGrantAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyGrantAlreadyExistsFault',
})

export type SnapshotCopyGrantAlreadyExistsFault =
  typeof SnapshotCopyGrantAlreadyExistsFaultSchema.infer

export const SnapshotCopyGrantQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyGrantQuotaExceededFault',
})

export type SnapshotCopyGrantQuotaExceededFault =
  typeof SnapshotCopyGrantQuotaExceededFaultSchema.infer

export const ScheduleDefinitionListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'ScheduleDefinitionList' })

export type ScheduleDefinitionList = typeof ScheduleDefinitionListSchema.infer

export const ScheduledSnapshotTimeListSchema = type(type(TStampSchema).and('unknown'))
  .array()
  .configure({ ref: 'ScheduledSnapshotTimeList' })

export type ScheduledSnapshotTimeList = typeof ScheduledSnapshotTimeListSchema.infer

export const ClusterAssociatedToScheduleSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(type('unknown').describe('<p/>')),
  'ScheduleAssociationState?': type(ScheduleStateSchema).and(type('unknown').describe('<p/>')),
})
  .describe('<p/>')
  .configure({ ref: 'ClusterAssociatedToSchedule' })

export type ClusterAssociatedToSchedule = typeof ClusterAssociatedToScheduleSchema.infer

export const AssociatedClusterListSchema = type(
  type(ClusterAssociatedToScheduleSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'AssociatedClusterList' })

export type AssociatedClusterList = typeof AssociatedClusterListSchema.infer

export const SnapshotScheduleSchema = type({
  'ScheduleDefinitions?': type(ScheduleDefinitionListSchema).and(
    type('unknown').describe('A list of ScheduleDefinitions.'),
  ),
  'ScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the schedule.'),
  ),
  'ScheduleDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the schedule.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An optional set of tags describing the schedule.'),
  ),
  'NextInvocations?': type(ScheduledSnapshotTimeListSchema).and(type('unknown').describe('<p/>')),
  'AssociatedClusterCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of clusters associated with the schedule.'),
  ),
  'AssociatedClusters?': type(AssociatedClusterListSchema).and(
    type('unknown').describe(
      'A list of clusters associated with the schedule. A maximum of 100 clusters is returned.',
    ),
  ),
})
  .describe(
    'Describes a snapshot schedule. You can set a regular interval for creating snapshots of a cluster. You can also schedule snapshots for specific dates. ',
  )
  .configure({ ref: 'SnapshotSchedule' })

export type SnapshotSchedule = typeof SnapshotScheduleSchema.infer

export const SnapshotScheduleAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'SnapshotScheduleAlreadyExistsFault',
})

export type SnapshotScheduleAlreadyExistsFault =
  typeof SnapshotScheduleAlreadyExistsFaultSchema.infer

export const SnapshotScheduleQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'SnapshotScheduleQuotaExceededFault',
})

export type SnapshotScheduleQuotaExceededFault =
  typeof SnapshotScheduleQuotaExceededFaultSchema.infer

export const ScheduleDefinitionTypeUnsupportedFaultSchema = type('unknown').configure({
  ref: 'ScheduleDefinitionTypeUnsupportedFault',
})

export type ScheduleDefinitionTypeUnsupportedFault =
  typeof ScheduleDefinitionTypeUnsupportedFaultSchema.infer

export const ResourceNotFoundFaultSchema = type('unknown').configure({
  ref: 'ResourceNotFoundFault',
})

export type ResourceNotFoundFault = typeof ResourceNotFoundFaultSchema.infer

export const UsageLimitFeatureTypeSchema = type(
  "'spectrum' | 'concurrency-scaling' | 'cross-region-datasharing'",
).configure({ ref: 'UsageLimitFeatureType' })

export type UsageLimitFeatureType = typeof UsageLimitFeatureTypeSchema.infer

export const UsageLimitLimitTypeSchema = type("'time' | 'data-scanned'").configure({
  ref: 'UsageLimitLimitType',
})

export type UsageLimitLimitType = typeof UsageLimitLimitTypeSchema.infer

export const UsageLimitPeriodSchema = type("'daily' | 'weekly' | 'monthly'").configure({
  ref: 'UsageLimitPeriod',
})

export type UsageLimitPeriod = typeof UsageLimitPeriodSchema.infer

export const UsageLimitBreachActionSchema = type("'log' | 'emit-metric' | 'disable'").configure({
  ref: 'UsageLimitBreachAction',
})

export type UsageLimitBreachAction = typeof UsageLimitBreachActionSchema.infer

export const UsageLimitSchema = type({
  'UsageLimitId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the usage limit.'),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster with a usage limit.'),
  ),
  'FeatureType?': type(UsageLimitFeatureTypeSchema).and(
    type('unknown').describe('The Amazon Redshift feature to which the limit applies.'),
  ),
  'LimitType?': type(UsageLimitLimitTypeSchema).and(
    type('unknown').describe(
      'The type of limit. Depending on the feature type, this can be based on a time duration or data size.',
    ),
  ),
  'Amount?': type(LongSchema).and(
    type('unknown').describe(
      'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB).',
    ),
  ),
  'Period?': type(UsageLimitPeriodSchema).and(
    type('unknown').describe(
      'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
    ),
  ),
  'BreachAction?': type(UsageLimitBreachActionSchema).and(
    type('unknown').describe(
      '<p>The action that Amazon Redshift takes when the limit is reached. Possible values are: </p> <ul> <li> <p> <b>log</b> - To log an event in a system table. The default is log.</p> </li> <li> <p> <b>emit-metric</b> - To emit CloudWatch metrics.</p> </li> <li> <p> <b>disable</b> - To disable the feature until the next usage period begins.</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('Describes a usage limit object for a cluster. ')
  .configure({ ref: 'UsageLimit' })

export type UsageLimit = typeof UsageLimitSchema.infer

export const UsageLimitAlreadyExistsFaultSchema = type('unknown').configure({
  ref: 'UsageLimitAlreadyExistsFault',
})

export type UsageLimitAlreadyExistsFault = typeof UsageLimitAlreadyExistsFaultSchema.infer

export const InvalidUsageLimitFaultSchema = type('unknown').configure({
  ref: 'InvalidUsageLimitFault',
})

export type InvalidUsageLimitFault = typeof InvalidUsageLimitFaultSchema.infer

export const DeleteAuthenticationProfileResultSchema = type({
  'AuthenticationProfileName?': type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile that was deleted.'),
  ),
}).configure({ ref: 'DeleteAuthenticationProfileResult' })

export type DeleteAuthenticationProfileResult = typeof DeleteAuthenticationProfileResultSchema.infer

export const AuthenticationProfileNotFoundFaultSchema = type('unknown').configure({
  ref: 'AuthenticationProfileNotFoundFault',
})

export type AuthenticationProfileNotFoundFault =
  typeof AuthenticationProfileNotFoundFaultSchema.infer

export const DeleteClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'DeleteClusterResult',
})

export type DeleteClusterResult = typeof DeleteClusterResultSchema.infer

export const InvalidClusterParameterGroupStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterParameterGroupStateFault',
})

export type InvalidClusterParameterGroupStateFault =
  typeof InvalidClusterParameterGroupStateFaultSchema.infer

export const DeleteClusterSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'DeleteClusterSnapshotResult',
})

export type DeleteClusterSnapshotResult = typeof DeleteClusterSnapshotResultSchema.infer

export const InvalidClusterSubnetStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterSubnetStateFault',
})

export type InvalidClusterSubnetStateFault = typeof InvalidClusterSubnetStateFaultSchema.infer

export const InvalidEndpointStateFaultSchema = type('unknown').configure({
  ref: 'InvalidEndpointStateFault',
})

export type InvalidEndpointStateFault = typeof InvalidEndpointStateFaultSchema.infer

export const EndpointNotFoundFaultSchema = type('unknown').configure({
  ref: 'EndpointNotFoundFault',
})

export type EndpointNotFoundFault = typeof EndpointNotFoundFaultSchema.infer

export const SubscriptionNotFoundFaultSchema = type('unknown').configure({
  ref: 'SubscriptionNotFoundFault',
})

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFaultSchema.infer

export const InvalidSubscriptionStateFaultSchema = type('unknown').configure({
  ref: 'InvalidSubscriptionStateFault',
})

export type InvalidSubscriptionStateFault = typeof InvalidSubscriptionStateFaultSchema.infer

export const InvalidHsmClientCertificateStateFaultSchema = type('unknown').configure({
  ref: 'InvalidHsmClientCertificateStateFault',
})

export type InvalidHsmClientCertificateStateFault =
  typeof InvalidHsmClientCertificateStateFaultSchema.infer

export const InvalidHsmConfigurationStateFaultSchema = type('unknown').configure({
  ref: 'InvalidHsmConfigurationStateFault',
})

export type InvalidHsmConfigurationStateFault = typeof InvalidHsmConfigurationStateFaultSchema.infer

export const ScheduledActionNotFoundFaultSchema = type('unknown').configure({
  ref: 'ScheduledActionNotFoundFault',
})

export type ScheduledActionNotFoundFault = typeof ScheduledActionNotFoundFaultSchema.infer

export const InvalidSnapshotCopyGrantStateFaultSchema = type('unknown').configure({
  ref: 'InvalidSnapshotCopyGrantStateFault',
})

export type InvalidSnapshotCopyGrantStateFault =
  typeof InvalidSnapshotCopyGrantStateFaultSchema.infer

export const SnapshotCopyGrantNotFoundFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyGrantNotFoundFault',
})

export type SnapshotCopyGrantNotFoundFault = typeof SnapshotCopyGrantNotFoundFaultSchema.infer

export const InvalidClusterSnapshotScheduleStateFaultSchema = type('unknown').configure({
  ref: 'InvalidClusterSnapshotScheduleStateFault',
})

export type InvalidClusterSnapshotScheduleStateFault =
  typeof InvalidClusterSnapshotScheduleStateFaultSchema.infer

export const UsageLimitNotFoundFaultSchema = type('unknown').configure({
  ref: 'UsageLimitNotFoundFault',
})

export type UsageLimitNotFoundFault = typeof UsageLimitNotFoundFaultSchema.infer

export const AttributeValueTargetSchema = type({
  'AttributeValue?': type(StringSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
})
  .describe('Describes an attribute value.')
  .configure({ ref: 'AttributeValueTarget' })

export type AttributeValueTarget = typeof AttributeValueTargetSchema.infer

export const AttributeValueListSchema = type(type(AttributeValueTargetSchema).and('unknown'))
  .array()
  .configure({ ref: 'AttributeValueList' })

export type AttributeValueList = typeof AttributeValueListSchema.infer

export const AccountAttributeSchema = type({
  'AttributeName?': type(StringSchema).and(type('unknown').describe('The name of the attribute.')),
  'AttributeValues?': type(AttributeValueListSchema).and(
    type('unknown').describe('A list of attribute values.'),
  ),
})
  .describe('A name value pair that describes an aspect of an account. ')
  .configure({ ref: 'AccountAttribute' })

export type AccountAttribute = typeof AccountAttributeSchema.infer

export const AttributeListSchema = type(type(AccountAttributeSchema).and('unknown'))
  .array()
  .configure({ ref: 'AttributeList' })

export type AttributeList = typeof AttributeListSchema.infer

export const AccountAttributeListSchema = type({
  'AccountAttributes?': type(AttributeListSchema).and(
    type('unknown').describe('A list of attributes assigned to an account.'),
  ),
}).configure({ ref: 'AccountAttributeList' })

export type AccountAttributeList = typeof AccountAttributeListSchema.infer

export const AuthenticationProfileSchema = type({
  'AuthenticationProfileName?': type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile.'),
  ),
  'AuthenticationProfileContent?': type(StringSchema).and(
    type('unknown').describe(
      'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
    ),
  ),
})
  .describe('Describes an authentication profile.')
  .configure({ ref: 'AuthenticationProfile' })

export type AuthenticationProfile = typeof AuthenticationProfileSchema.infer

export const AuthenticationProfileListSchema = type(AuthenticationProfileSchema)
  .array()
  .configure({ ref: 'AuthenticationProfileList' })

export type AuthenticationProfileList = typeof AuthenticationProfileListSchema.infer

export const DescribeAuthenticationProfilesResultSchema = type({
  'AuthenticationProfiles?': type(AuthenticationProfileListSchema).and(
    type('unknown').describe('The list of authentication profiles.'),
  ),
}).configure({ ref: 'DescribeAuthenticationProfilesResult' })

export type DescribeAuthenticationProfilesResult =
  typeof DescribeAuthenticationProfilesResultSchema.infer

export const RevisionTargetSchema = type({
  'DatabaseRevision?': type(StringSchema).and(
    type('unknown').describe(
      'A unique string that identifies the version to update the cluster to. You can use this value in <a>ModifyClusterDbRevision</a>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A string that describes the changes and features that will be applied to the cluster when it is updated to the corresponding <a>ClusterDbRevision</a>.',
    ),
  ),
  'DatabaseRevisionReleaseDate?': type(TStampSchema).and(
    type('unknown').describe('The date on which the database revision was released.'),
  ),
})
  .describe('Describes a <code>RevisionTarget</code>.')
  .configure({ ref: 'RevisionTarget' })

export type RevisionTarget = typeof RevisionTargetSchema.infer

export const RevisionTargetsListSchema = type(type(RevisionTargetSchema).and('unknown'))
  .array()
  .configure({ ref: 'RevisionTargetsList' })

export type RevisionTargetsList = typeof RevisionTargetsListSchema.infer

export const ClusterDbRevisionSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the cluster.'),
  ),
  'CurrentDatabaseRevision?': type(StringSchema).and(
    type('unknown').describe('A string representing the current cluster version.'),
  ),
  'DatabaseRevisionReleaseDate?': type(TStampSchema).and(
    type('unknown').describe('The date on which the database revision was released.'),
  ),
  'RevisionTargets?': type(RevisionTargetsListSchema).and(
    type('unknown').describe(
      'A list of <code>RevisionTarget</code> objects, where each object describes the database revision that a cluster can be updated to.',
    ),
  ),
})
  .describe('Describes a <code>ClusterDbRevision</code>.')
  .configure({ ref: 'ClusterDbRevision' })

export type ClusterDbRevision = typeof ClusterDbRevisionSchema.infer

export const ClusterDbRevisionsListSchema = type(type(ClusterDbRevisionSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterDbRevisionsList' })

export type ClusterDbRevisionsList = typeof ClusterDbRevisionsListSchema.infer

export const ClusterDbRevisionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A string representing the starting point for the next set of revisions. If a value is returned in a response, you can retrieve the next set of revisions by providing the value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all revisions have already been returned.',
    ),
  ),
  'ClusterDbRevisions?': type(ClusterDbRevisionsListSchema).and(
    type('unknown').describe('A list of revisions.'),
  ),
}).configure({ ref: 'ClusterDbRevisionsMessage' })

export type ClusterDbRevisionsMessage = typeof ClusterDbRevisionsMessageSchema.infer

export const ParameterGroupListSchema = type(type(ClusterParameterGroupSchema).and('unknown'))
  .array()
  .configure({ ref: 'ParameterGroupList' })

export type ParameterGroupList = typeof ParameterGroupListSchema.infer

export const ClusterParameterGroupsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ParameterGroups?': type(ParameterGroupListSchema).and(
    type('unknown').describe(
      'A list of <a>ClusterParameterGroup</a> instances. Each instance describes one cluster parameter group. ',
    ),
  ),
})
  .describe('Contains the output from the <a>DescribeClusterParameterGroups</a> action. ')
  .configure({ ref: 'ClusterParameterGroupsMessage' })

export type ClusterParameterGroupsMessage = typeof ClusterParameterGroupsMessageSchema.infer

export const ParameterApplyTypeSchema = type("'static' | 'dynamic'").configure({
  ref: 'ParameterApplyType',
})

export type ParameterApplyType = typeof ParameterApplyTypeSchema.infer

export const ParameterSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter.'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      'The source of the parameter value, such as "engine-default" or "user".',
    ),
  ),
  'DataType?': type(StringSchema).and(type('unknown').describe('The data type of the parameter.')),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('The valid range of values for the parameter.'),
  ),
  'ApplyType?': type(ParameterApplyTypeSchema).and(
    type('unknown').describe(
      'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
    ),
  ),
  'IsModifiable?': type(BooleanSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
    ),
  ),
  'MinimumEngineVersion?': type(StringSchema).and(
    type('unknown').describe('The earliest engine version to which the parameter can apply.'),
  ),
})
  .describe('Describes a parameter in a cluster parameter group.')
  .configure({ ref: 'Parameter' })

export type Parameter = typeof ParameterSchema.infer

export const ParametersListSchema = type(type(ParameterSchema).and('unknown'))
  .array()
  .configure({ ref: 'ParametersList' })

export type ParametersList = typeof ParametersListSchema.infer

export const ClusterParameterGroupDetailsSchema = type({
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe(
      'A list of <a>Parameter</a> instances. Each instance lists the parameters of one cluster parameter group. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
})
  .describe('Contains the output from the <a>DescribeClusterParameters</a> action. ')
  .configure({ ref: 'ClusterParameterGroupDetails' })

export type ClusterParameterGroupDetails = typeof ClusterParameterGroupDetailsSchema.infer

export const ClusterSecurityGroupsSchema = type(type(ClusterSecurityGroupSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterSecurityGroups' })

export type ClusterSecurityGroups = typeof ClusterSecurityGroupsSchema.infer

export const ClusterSecurityGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ClusterSecurityGroups?': type(ClusterSecurityGroupsSchema).and(
    type('unknown').describe('A list of <a>ClusterSecurityGroup</a> instances. '),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ClusterSecurityGroupMessage' })

export type ClusterSecurityGroupMessage = typeof ClusterSecurityGroupMessageSchema.infer

export const SnapshotListSchema = type(type(SnapshotSchema).and('unknown'))
  .array()
  .configure({ ref: 'SnapshotList' })

export type SnapshotList = typeof SnapshotListSchema.infer

export const SnapshotMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'Snapshots?': type(SnapshotListSchema).and(
    type('unknown').describe('A list of <a>Snapshot</a> instances. '),
  ),
})
  .describe('Contains the output from the <a>DescribeClusterSnapshots</a> action. ')
  .configure({ ref: 'SnapshotMessage' })

export type SnapshotMessage = typeof SnapshotMessageSchema.infer

export const SnapshotAttributeToSortBySchema = type(
  "'SOURCE_TYPE' | 'TOTAL_SIZE' | 'CREATE_TIME'",
).configure({ ref: 'SnapshotAttributeToSortBy' })

export type SnapshotAttributeToSortBy = typeof SnapshotAttributeToSortBySchema.infer

export const SortByOrderSchema = type("'ASC' | 'DESC'").configure({ ref: 'SortByOrder' })

export type SortByOrder = typeof SortByOrderSchema.infer

export const SnapshotSortingEntitySchema = type({
  Attribute: type(SnapshotAttributeToSortBySchema).and(
    type('unknown').describe('The category for sorting the snapshots.'),
  ),
  'SortOrder?': type(SortByOrderSchema).and(
    type('unknown').describe('The order for listing the attributes.'),
  ),
})
  .describe('Describes a sorting entity')
  .configure({ ref: 'SnapshotSortingEntity' })

export type SnapshotSortingEntity = typeof SnapshotSortingEntitySchema.infer

export const ClusterSubnetGroupsSchema = type(type(ClusterSubnetGroupSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterSubnetGroups' })

export type ClusterSubnetGroups = typeof ClusterSubnetGroupsSchema.infer

export const ClusterSubnetGroupMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ClusterSubnetGroups?': type(ClusterSubnetGroupsSchema).and(
    type('unknown').describe('A list of <a>ClusterSubnetGroup</a> instances. '),
  ),
})
  .describe('Contains the output from the <a>DescribeClusterSubnetGroups</a> action. ')
  .configure({ ref: 'ClusterSubnetGroupMessage' })

export type ClusterSubnetGroupMessage = typeof ClusterSubnetGroupMessageSchema.infer

export const SupportedOperationSchema = type({
  'OperationName?': type(StringSchema).and(
    type('unknown').describe('A list of the supported operations.'),
  ),
})
  .describe('Describes the operations that are allowed on a maintenance track.')
  .configure({ ref: 'SupportedOperation' })

export type SupportedOperation = typeof SupportedOperationSchema.infer

export const SupportedOperationListSchema = type(type(SupportedOperationSchema).and('unknown'))
  .array()
  .configure({ ref: 'SupportedOperationList' })

export type SupportedOperationList = typeof SupportedOperationListSchema.infer

export const UpdateTargetSchema = type({
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe('The name of the new maintenance track.'),
  ),
  'DatabaseVersion?': type(StringSchema).and(
    type('unknown').describe('The cluster version for the new maintenance track.'),
  ),
  'SupportedOperations?': type(SupportedOperationListSchema).and(
    type('unknown').describe('A list of operations supported by the maintenance track.'),
  ),
})
  .describe('A maintenance track that you can switch the current track to.')
  .configure({ ref: 'UpdateTarget' })

export type UpdateTarget = typeof UpdateTargetSchema.infer

export const EligibleTracksToUpdateListSchema = type(type(UpdateTargetSchema).and('unknown'))
  .array()
  .configure({ ref: 'EligibleTracksToUpdateList' })

export type EligibleTracksToUpdateList = typeof EligibleTracksToUpdateListSchema.infer

export const MaintenanceTrackSchema = type({
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the maintenance track. Possible values are <code>current</code> and <code>trailing</code>.',
    ),
  ),
  'DatabaseVersion?': type(StringSchema).and(
    type('unknown').describe('The version number for the cluster release.'),
  ),
  'UpdateTargets?': type(EligibleTracksToUpdateListSchema).and(
    type('unknown').describe(
      'An array of <a>UpdateTarget</a> objects to update with the maintenance track. ',
    ),
  ),
})
  .describe(
    'Defines a maintenance track that determines which Amazon Redshift version to apply during a maintenance window. If the value for <code>MaintenanceTrack</code> is <code>current</code>, the cluster is updated to the most recently certified maintenance release. If the value is <code>trailing</code>, the cluster is updated to the previously certified maintenance release. ',
  )
  .configure({ ref: 'MaintenanceTrack' })

export type MaintenanceTrack = typeof MaintenanceTrackSchema.infer

export const TrackListSchema = type(type(MaintenanceTrackSchema).and('unknown'))
  .array()
  .configure({ ref: 'TrackList' })

export type TrackList = typeof TrackListSchema.infer

export const TrackListMessageSchema = type({
  'MaintenanceTracks?': type(TrackListSchema).and(
    type('unknown').describe(
      'A list of maintenance tracks output by the <code>DescribeClusterTracks</code> operation. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point to return a set of response tracklist records. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
    ),
  ),
}).configure({ ref: 'TrackListMessage' })

export type TrackListMessage = typeof TrackListMessageSchema.infer

export const ClusterVersionSchema = type({
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe('The version number used by the cluster.'),
  ),
  'ClusterParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group family for the cluster.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the cluster version.'),
  ),
})
  .describe(
    'Describes a cluster version, including the parameter group family and description of the version.',
  )
  .configure({ ref: 'ClusterVersion' })

export type ClusterVersion = typeof ClusterVersionSchema.infer

export const ClusterVersionListSchema = type(type(ClusterVersionSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterVersionList' })

export type ClusterVersionList = typeof ClusterVersionListSchema.infer

export const ClusterVersionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ClusterVersions?': type(ClusterVersionListSchema).and(
    type('unknown').describe('A list of <code>Version</code> elements. '),
  ),
})
  .describe('Contains the output from the <a>DescribeClusterVersions</a> action. ')
  .configure({ ref: 'ClusterVersionsMessage' })

export type ClusterVersionsMessage = typeof ClusterVersionsMessageSchema.infer

export const ClusterListSchema = type(type(ClusterSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterList' })

export type ClusterList = typeof ClusterListSchema.infer

export const ClustersMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'Clusters?': type(ClusterListSchema).and(
    type('unknown').describe(
      'A list of <code>Cluster</code> objects, where each object describes one cluster. ',
    ),
  ),
})
  .describe('Contains the output from the <a>DescribeClusters</a> action. ')
  .configure({ ref: 'ClustersMessage' })

export type ClustersMessage = typeof ClustersMessageSchema.infer

export const DataShareListSchema = type(DataShareSchema).array().configure({ ref: 'DataShareList' })

export type DataShareList = typeof DataShareListSchema.infer

export const DescribeDataSharesResultSchema = type({
  'DataShares?': type(DataShareListSchema).and(
    type('unknown').describe('The results returned from describing datashares.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesResult' })

export type DescribeDataSharesResult = typeof DescribeDataSharesResultSchema.infer

export const DescribeDataSharesForConsumerResultSchema = type({
  'DataShares?': type(DataShareListSchema).and(
    type('unknown').describe('Shows the results of datashares available for consumers.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesForConsumerResult' })

export type DescribeDataSharesForConsumerResult =
  typeof DescribeDataSharesForConsumerResultSchema.infer

export const DescribeDataSharesForProducerResultSchema = type({
  'DataShares?': type(DataShareListSchema).and(
    type('unknown').describe('Shows the results of datashares available for producers.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesForProducerResult' })

export type DescribeDataSharesForProducerResult =
  typeof DescribeDataSharesForProducerResultSchema.infer

export const DefaultClusterParametersSchema = type({
  'ParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster parameter group family to which the engine default parameters apply.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe('The list of cluster default parameters.'),
  ),
})
  .describe('Describes the default cluster parameters for a parameter group family.')
  .configure({ ref: 'DefaultClusterParameters' })

export type DefaultClusterParameters = typeof DefaultClusterParametersSchema.infer

export const DescribeDefaultClusterParametersResultSchema = type({
  'DefaultClusterParameters?': DefaultClusterParametersSchema,
}).configure({ ref: 'DescribeDefaultClusterParametersResult' })

export type DescribeDefaultClusterParametersResult =
  typeof DescribeDefaultClusterParametersResultSchema.infer

export const EndpointAccessesSchema = type(EndpointAccessSchema)
  .array()
  .configure({ ref: 'EndpointAccesses' })

export type EndpointAccesses = typeof EndpointAccessesSchema.infer

export const EndpointAccessListSchema = type({
  'EndpointAccessList?': type(EndpointAccessesSchema).and(
    type('unknown').describe('The list of endpoints with access to the cluster.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
    ),
  ),
}).configure({ ref: 'EndpointAccessList' })

export type EndpointAccessList = typeof EndpointAccessListSchema.infer

export const EndpointAuthorizationsSchema = type(EndpointAuthorizationSchema)
  .array()
  .configure({ ref: 'EndpointAuthorizations' })

export type EndpointAuthorizations = typeof EndpointAuthorizationsSchema.infer

export const EndpointAuthorizationListSchema = type({
  'EndpointAuthorizationList?': type(EndpointAuthorizationsSchema).and(
    type('unknown').describe('The authorizations to an endpoint.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
    ),
  ),
}).configure({ ref: 'EndpointAuthorizationList' })

export type EndpointAuthorizationList = typeof EndpointAuthorizationListSchema.infer

export const EventInfoMapSchema = type({
  'EventId?': type(StringSchema).and(
    type('unknown').describe('The identifier of an Amazon Redshift event.'),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe('The category of an Amazon Redshift event.'),
  ),
  'EventDescription?': type(StringSchema).and(
    type('unknown').describe('The description of an Amazon Redshift event.'),
  ),
  'Severity?': type(StringSchema).and(
    type('unknown').describe('<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>'),
  ),
})
  .describe('Describes event information.')
  .configure({ ref: 'EventInfoMap' })

export type EventInfoMap = typeof EventInfoMapSchema.infer

export const EventInfoMapListSchema = type(type(EventInfoMapSchema).and('unknown'))
  .array()
  .configure({ ref: 'EventInfoMapList' })

export type EventInfoMapList = typeof EventInfoMapListSchema.infer

export const EventCategoriesMapSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The source type, such as cluster or cluster-snapshot, that the returned categories belong to.',
    ),
  ),
  'Events?': type(EventInfoMapListSchema).and(
    type('unknown').describe('The events in the event category.'),
  ),
})
  .describe('Describes event categories.')
  .configure({ ref: 'EventCategoriesMap' })

export type EventCategoriesMap = typeof EventCategoriesMapSchema.infer

export const EventCategoriesMapListSchema = type(type(EventCategoriesMapSchema).and('unknown'))
  .array()
  .configure({ ref: 'EventCategoriesMapList' })

export type EventCategoriesMapList = typeof EventCategoriesMapListSchema.infer

export const EventCategoriesMessageSchema = type({
  'EventCategoriesMapList?': type(EventCategoriesMapListSchema).and(
    type('unknown').describe('A list of event categories descriptions.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'EventCategoriesMessage' })

export type EventCategoriesMessage = typeof EventCategoriesMessageSchema.infer

export const EventSubscriptionsListSchema = type(type(EventSubscriptionSchema).and('unknown'))
  .array()
  .configure({ ref: 'EventSubscriptionsList' })

export type EventSubscriptionsList = typeof EventSubscriptionsListSchema.infer

export const EventSubscriptionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'EventSubscriptionsList?': type(EventSubscriptionsListSchema).and(
    type('unknown').describe('A list of event subscriptions.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'EventSubscriptionsMessage' })

export type EventSubscriptionsMessage = typeof EventSubscriptionsMessageSchema.infer

export const SourceTypeSchema = type(
  "'cluster' | 'cluster-parameter-group' | 'cluster-security-group' | 'cluster-snapshot' | 'scheduled-action'",
).configure({ ref: 'SourceType' })

export type SourceType = typeof SourceTypeSchema.infer

export const EventSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier for the source of the event.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe('The source type for this event.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The text of this event.')),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      '<p>A list of the event categories.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
    ),
  ),
  'Severity?': type(StringSchema).and(
    type('unknown').describe('<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>'),
  ),
  'Date?': type(TStampSchema).and(type('unknown').describe('The date and time of the event.')),
  'EventId?': type(StringSchema).and(type('unknown').describe('The identifier of the event.')),
})
  .describe('Describes an event.')
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventListSchema = type(type(EventSchema).and('unknown'))
  .array()
  .configure({ ref: 'EventList' })

export type EventList = typeof EventListSchema.infer

export const EventsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'Events?': type(EventListSchema).and(
    type('unknown').describe('A list of <code>Event</code> instances. '),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'EventsMessage' })

export type EventsMessage = typeof EventsMessageSchema.infer

export const HsmClientCertificateListSchema = type(type(HsmClientCertificateSchema).and('unknown'))
  .array()
  .configure({ ref: 'HsmClientCertificateList' })

export type HsmClientCertificateList = typeof HsmClientCertificateListSchema.infer

export const HsmClientCertificateMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'HsmClientCertificates?': type(HsmClientCertificateListSchema).and(
    type('unknown').describe(
      'A list of the identifiers for one or more HSM client certificates used by Amazon Redshift clusters to store and retrieve database encryption keys in an HSM.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'HsmClientCertificateMessage' })

export type HsmClientCertificateMessage = typeof HsmClientCertificateMessageSchema.infer

export const HsmConfigurationListSchema = type(type(HsmConfigurationSchema).and('unknown'))
  .array()
  .configure({ ref: 'HsmConfigurationList' })

export type HsmConfigurationList = typeof HsmConfigurationListSchema.infer

export const HsmConfigurationMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'HsmConfigurations?': type(HsmConfigurationListSchema).and(
    type('unknown').describe('A list of <code>HsmConfiguration</code> objects.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'HsmConfigurationMessage' })

export type HsmConfigurationMessage = typeof HsmConfigurationMessageSchema.infer

export const LogDestinationTypeSchema = type("'s3' | 'cloudwatch'").configure({
  ref: 'LogDestinationType',
})

export type LogDestinationType = typeof LogDestinationTypeSchema.infer

export const LogTypeListSchema = type(StringSchema).array().configure({ ref: 'LogTypeList' })

export type LogTypeList = typeof LogTypeListSchema.infer

export const LoggingStatusSchema = type({
  'LoggingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      ' <code>true</code> if logging is on, <code>false</code> if logging is off.',
    ),
  ),
  'BucketName?': type(StringSchema).and(
    type('unknown').describe('The name of the S3 bucket where the log files are stored.'),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe('The prefix applied to the log file names.'),
  ),
  'LastSuccessfulDeliveryTime?': type(TStampSchema).and(
    type('unknown').describe('The last time that logs were delivered.'),
  ),
  'LastFailureTime?': type(TStampSchema).and(
    type('unknown').describe('The last time when logs failed to be delivered.'),
  ),
  'LastFailureMessage?': type(StringSchema).and(
    type('unknown').describe('The message indicating that logs failed to be delivered.'),
  ),
  'LogDestinationType?': type(LogDestinationTypeSchema).and(
    type('unknown').describe(
      'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
    ),
  ),
  'LogExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
    ),
  ),
})
  .describe('Describes the status of logging for a cluster.')
  .configure({ ref: 'LoggingStatus' })

export type LoggingStatus = typeof LoggingStatusSchema.infer

export const ModeSchema = type("'standard' | 'high-performance'").configure({ ref: 'Mode' })

export type Mode = typeof ModeSchema.infer

export const NodeConfigurationOptionSchema = type({
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type, such as, "ds2.8xlarge".'),
  ),
  'NumberOfNodes?': type(IntegerSchema).and(type('unknown').describe('The number of nodes.')),
  'EstimatedDiskUtilizationPercent?': type(DoubleOptionalSchema).and(
    type('unknown').describe('The estimated disk utilizaton percentage.'),
  ),
  'Mode?': type(ModeSchema).and(
    type('unknown').describe('The category of the node configuration recommendation.'),
  ),
})
  .describe('A list of node configurations.')
  .configure({ ref: 'NodeConfigurationOption' })

export type NodeConfigurationOption = typeof NodeConfigurationOptionSchema.infer

export const NodeConfigurationOptionListSchema = type(
  type(NodeConfigurationOptionSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'NodeConfigurationOptionList' })

export type NodeConfigurationOptionList = typeof NodeConfigurationOptionListSchema.infer

export const NodeConfigurationOptionsMessageSchema = type({
  'NodeConfigurationOptionList?': type(NodeConfigurationOptionListSchema).and(
    type('unknown').describe('A list of valid node configurations.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
}).configure({ ref: 'NodeConfigurationOptionsMessage' })

export type NodeConfigurationOptionsMessage = typeof NodeConfigurationOptionsMessageSchema.infer

export const NodeConfigurationOptionsFilterNameSchema = type(
  "'NodeType' | 'NumberOfNodes' | 'EstimatedDiskUtilizationPercent' | 'Mode'",
).configure({ ref: 'NodeConfigurationOptionsFilterName' })

export type NodeConfigurationOptionsFilterName =
  typeof NodeConfigurationOptionsFilterNameSchema.infer

export const OperatorTypeSchema = type(
  "'eq' | 'lt' | 'gt' | 'le' | 'ge' | 'in' | 'between'",
).configure({ ref: 'OperatorType' })

export type OperatorType = typeof OperatorTypeSchema.infer

export const ValueStringListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'ValueStringList' })

export type ValueStringList = typeof ValueStringListSchema.infer

export const NodeConfigurationOptionsFilterSchema = type({
  'Name?': type(NodeConfigurationOptionsFilterNameSchema).and(
    type('unknown').describe('The name of the element to filter.'),
  ),
  'Operator?': type(OperatorTypeSchema).and(
    type('unknown').describe(
      "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
    ),
  ),
  'Values?': type(ValueStringListSchema).and(
    type('unknown').describe(
      'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
    ),
  ),
})
  .describe('A set of elements to filter the returned node configurations.')
  .configure({ ref: 'NodeConfigurationOptionsFilter' })

export type NodeConfigurationOptionsFilter = typeof NodeConfigurationOptionsFilterSchema.infer

export const AccessToSnapshotDeniedFaultSchema = type('unknown').configure({
  ref: 'AccessToSnapshotDeniedFault',
})

export type AccessToSnapshotDeniedFault = typeof AccessToSnapshotDeniedFaultSchema.infer

export const AvailabilityZoneListSchema = type(type(AvailabilityZoneSchema).and('unknown'))
  .array()
  .configure({ ref: 'AvailabilityZoneList' })

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const OrderableClusterOptionSchema = type({
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the orderable cluster.'),
  ),
  'ClusterType?': type(StringSchema).and(
    type('unknown').describe('The cluster type, for example <code>multi-node</code>. '),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type for the orderable cluster.'),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe('A list of availability zones for the orderable cluster.'),
  ),
})
  .describe('Describes an orderable cluster option.')
  .configure({ ref: 'OrderableClusterOption' })

export type OrderableClusterOption = typeof OrderableClusterOptionSchema.infer

export const OrderableClusterOptionsListSchema = type(
  type(OrderableClusterOptionSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'OrderableClusterOptionsList' })

export type OrderableClusterOptionsList = typeof OrderableClusterOptionsListSchema.infer

export const OrderableClusterOptionsMessageSchema = type({
  'OrderableClusterOptions?': type(OrderableClusterOptionsListSchema).and(
    type('unknown').describe(
      'An <code>OrderableClusterOption</code> structure containing information about orderable options for the cluster.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
})
  .describe('Contains the output from the <a>DescribeOrderableClusterOptions</a> action. ')
  .configure({ ref: 'OrderableClusterOptionsMessage' })

export type OrderableClusterOptionsMessage = typeof OrderableClusterOptionsMessageSchema.infer

export const PartnerIntegrationStatusSchema = type(
  "'Active' | 'Inactive' | 'RuntimeFailure' | 'ConnectionFailure'",
).configure({ ref: 'PartnerIntegrationStatus' })

export type PartnerIntegrationStatus = typeof PartnerIntegrationStatusSchema.infer

export const PartnerIntegrationStatusMessageSchema = type('string')
  .and(/^[\x20-\x7E]+$/)
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))
  .configure({ ref: 'PartnerIntegrationStatusMessage' })

export type PartnerIntegrationStatusMessage = typeof PartnerIntegrationStatusMessageSchema.infer

export const PartnerIntegrationInfoSchema = type({
  'DatabaseName?': type(PartnerIntegrationDatabaseNameSchema).and(
    type('unknown').describe('The name of the database that receives data from a partner.'),
  ),
  'PartnerName?': type(PartnerIntegrationPartnerNameSchema).and(
    type('unknown').describe('The name of the partner.'),
  ),
  'Status?': type(PartnerIntegrationStatusSchema).and(
    type('unknown').describe('The partner integration status.'),
  ),
  'StatusMessage?': type(PartnerIntegrationStatusMessageSchema).and(
    type('unknown').describe('The status message provided by the partner.'),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('The date (UTC) that the partner integration was created.'),
  ),
  'UpdatedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The date (UTC) that the partner integration status was last updated by the partner.',
    ),
  ),
})
  .describe('Describes a partner integration.')
  .configure({ ref: 'PartnerIntegrationInfo' })

export type PartnerIntegrationInfo = typeof PartnerIntegrationInfoSchema.infer

export const PartnerIntegrationInfoListSchema = type(
  type(PartnerIntegrationInfoSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'PartnerIntegrationInfoList' })

export type PartnerIntegrationInfoList = typeof PartnerIntegrationInfoListSchema.infer

export const DescribePartnersOutputMessageSchema = type({
  'PartnerIntegrationInfoList?': type(PartnerIntegrationInfoListSchema).and(
    type('unknown').describe('A list of partner integrations.'),
  ),
}).configure({ ref: 'DescribePartnersOutputMessage' })

export type DescribePartnersOutputMessage = typeof DescribePartnersOutputMessageSchema.infer

export const ReservedNodeExchangeStatusListSchema = type(
  type(ReservedNodeExchangeStatusSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'ReservedNodeExchangeStatusList' })

export type ReservedNodeExchangeStatusList = typeof ReservedNodeExchangeStatusListSchema.infer

export const DescribeReservedNodeExchangeStatusOutputMessageSchema = type({
  'ReservedNodeExchangeStatusDetails?': type(ReservedNodeExchangeStatusListSchema).and(
    type('unknown').describe(
      'The details of the reserved-node exchange request, including the status, request time, source reserved-node identifier, and additional details.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request.',
    ),
  ),
}).configure({ ref: 'DescribeReservedNodeExchangeStatusOutputMessage' })

export type DescribeReservedNodeExchangeStatusOutputMessage =
  typeof DescribeReservedNodeExchangeStatusOutputMessageSchema.infer

export const ReservedNodeExchangeNotFoundFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeExchangeNotFoundFault',
})

export type ReservedNodeExchangeNotFoundFault = typeof ReservedNodeExchangeNotFoundFaultSchema.infer

export const ReservedNodeOfferingSchema = type({
  'ReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The offering identifier.'),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('The node type offered by the reserved node offering.'),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe(
      'The duration, in seconds, for which the offering will reserve the node.',
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The upfront fixed charge you will pay to purchase the specific reserved node offering.',
    ),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The rate you are charged for each hour the cluster that is using the offering is running.',
    ),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe('The currency code for the compute nodes offering.'),
  ),
  'OfferingType?': type(StringSchema).and(
    type('unknown').describe(
      'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
    ),
  ),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe(
      'The charge to your account regardless of whether you are creating any clusters using the node offering. Recurring charges are only in effect for heavy-utilization reserved nodes.',
    ),
  ),
  'ReservedNodeOfferingType?': type(ReservedNodeOfferingTypeSchema).and(
    type('unknown').describe('<p/>'),
  ),
})
  .describe('Describes a reserved node offering.')
  .configure({ ref: 'ReservedNodeOffering' })

export type ReservedNodeOffering = typeof ReservedNodeOfferingSchema.infer

export const ReservedNodeOfferingListSchema = type(type(ReservedNodeOfferingSchema).and('unknown'))
  .array()
  .configure({ ref: 'ReservedNodeOfferingList' })

export type ReservedNodeOfferingList = typeof ReservedNodeOfferingListSchema.infer

export const ReservedNodeOfferingsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ReservedNodeOfferings?': type(ReservedNodeOfferingListSchema).and(
    type('unknown').describe('A list of <code>ReservedNodeOffering</code> objects.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ReservedNodeOfferingsMessage' })

export type ReservedNodeOfferingsMessage = typeof ReservedNodeOfferingsMessageSchema.infer

export const ReservedNodeListSchema = type(type(ReservedNodeSchema).and('unknown'))
  .array()
  .configure({ ref: 'ReservedNodeList' })

export type ReservedNodeList = typeof ReservedNodeListSchema.infer

export const ReservedNodesMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'ReservedNodes?': type(ReservedNodeListSchema).and(
    type('unknown').describe('The list of <code>ReservedNode</code> objects.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ReservedNodesMessage' })

export type ReservedNodesMessage = typeof ReservedNodesMessageSchema.infer

export const ScheduledActionListSchema = type(type(ScheduledActionSchema).and('unknown'))
  .array()
  .configure({ ref: 'ScheduledActionList' })

export type ScheduledActionList = typeof ScheduledActionListSchema.infer

export const ScheduledActionsMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'ScheduledActions?': type(ScheduledActionListSchema).and(
    type('unknown').describe('List of retrieved scheduled actions. '),
  ),
}).configure({ ref: 'ScheduledActionsMessage' })

export type ScheduledActionsMessage = typeof ScheduledActionsMessageSchema.infer

export const ScheduledActionFilterNameSchema = type("'cluster-identifier' | 'iam-role'").configure({
  ref: 'ScheduledActionFilterName',
})

export type ScheduledActionFilterName = typeof ScheduledActionFilterNameSchema.infer

export const ScheduledActionFilterSchema = type({
  Name: type(ScheduledActionFilterNameSchema).and(
    type('unknown').describe('The type of element to filter. '),
  ),
  Values: type(ValueStringListSchema).and(
    type('unknown').describe(
      'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
    ),
  ),
})
  .describe('A set of elements to filter the returned scheduled actions. ')
  .configure({ ref: 'ScheduledActionFilter' })

export type ScheduledActionFilter = typeof ScheduledActionFilterSchema.infer

export const SnapshotCopyGrantListSchema = type(type(SnapshotCopyGrantSchema).and('unknown'))
  .array()
  .configure({ ref: 'SnapshotCopyGrantList' })

export type SnapshotCopyGrantList = typeof SnapshotCopyGrantListSchema.infer

export const SnapshotCopyGrantMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
    ),
  ),
  'SnapshotCopyGrants?': type(SnapshotCopyGrantListSchema).and(
    type('unknown').describe('The list of <code>SnapshotCopyGrant</code> objects.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'SnapshotCopyGrantMessage' })

export type SnapshotCopyGrantMessage = typeof SnapshotCopyGrantMessageSchema.infer

export const SnapshotScheduleListSchema = type(type(SnapshotScheduleSchema).and('unknown'))
  .array()
  .configure({ ref: 'SnapshotScheduleList' })

export type SnapshotScheduleList = typeof SnapshotScheduleListSchema.infer

export const DescribeSnapshotSchedulesOutputMessageSchema = type({
  'SnapshotSchedules?': type(SnapshotScheduleListSchema).and(
    type('unknown').describe('A list of SnapshotSchedules.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
    ),
  ),
}).configure({ ref: 'DescribeSnapshotSchedulesOutputMessage' })

export type DescribeSnapshotSchedulesOutputMessage =
  typeof DescribeSnapshotSchedulesOutputMessageSchema.infer

export const CustomerStorageMessageSchema = type({
  'TotalBackupSizeInMegaBytes?': type(DoubleSchema).and(
    type('unknown').describe('The total amount of storage currently used for snapshots.'),
  ),
  'TotalProvisionedStorageInMegaBytes?': type(DoubleSchema).and(
    type('unknown').describe('The total amount of storage currently provisioned.'),
  ),
}).configure({ ref: 'CustomerStorageMessage' })

export type CustomerStorageMessage = typeof CustomerStorageMessageSchema.infer

export const TableRestoreStatusTypeSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'CANCELED'",
).configure({ ref: 'TableRestoreStatusType' })

export type TableRestoreStatusType = typeof TableRestoreStatusTypeSchema.infer

export const TableRestoreStatusSchema = type({
  'TableRestoreRequestId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the table restore request.'),
  ),
  'Status?': type(TableRestoreStatusTypeSchema).and(
    type('unknown').describe(
      '<p>A value that describes the current state of the table restore request.</p> <p>Valid Values: <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code> </p>',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the status of the table restore request. Status values include <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code>.',
    ),
  ),
  'RequestTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The time that the table restore request was made, in Universal Coordinated Time (UTC).',
    ),
  ),
  'ProgressInMegaBytes?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The amount of data restored to the new table so far, in megabytes (MB).',
    ),
  ),
  'TotalDataInMegaBytes?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The total amount of data to restore to the new table, in megabytes (MB).',
    ),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Redshift cluster that the table is being restored to.',
    ),
  ),
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the snapshot that the table is being restored from.',
    ),
  ),
  'SourceDatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source database that contains the table being restored.',
    ),
  ),
  'SourceSchemaName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source schema that contains the table being restored.',
    ),
  ),
  'SourceTableName?': type(StringSchema).and(
    type('unknown').describe('The name of the source table being restored.'),
  ),
  'TargetDatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of the database to restore the table to.'),
  ),
  'TargetSchemaName?': type(StringSchema).and(
    type('unknown').describe('The name of the schema to restore the table to.'),
  ),
  'NewTableName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the table to create as a result of the table restore request.',
    ),
  ),
})
  .describe('Describes the status of a <a>RestoreTableFromClusterSnapshot</a> operation.')
  .configure({ ref: 'TableRestoreStatus' })

export type TableRestoreStatus = typeof TableRestoreStatusSchema.infer

export const TableRestoreStatusListSchema = type(type(TableRestoreStatusSchema).and('unknown'))
  .array()
  .configure({ ref: 'TableRestoreStatusList' })

export type TableRestoreStatusList = typeof TableRestoreStatusListSchema.infer

export const TableRestoreStatusMessageSchema = type({
  'TableRestoreStatusDetails?': type(TableRestoreStatusListSchema).and(
    type('unknown').describe('A list of status details for one or more table restore requests.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token that can be used in a subsequent <a>DescribeTableRestoreStatus</a> request.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'TableRestoreStatusMessage' })

export type TableRestoreStatusMessage = typeof TableRestoreStatusMessageSchema.infer

export const TableRestoreNotFoundFaultSchema = type('unknown').configure({
  ref: 'TableRestoreNotFoundFault',
})

export type TableRestoreNotFoundFault = typeof TableRestoreNotFoundFaultSchema.infer

export const TaggedResourceSchema = type({
  'Tag?': type(TagSchema).and(type('unknown').describe('The tag for the resource.')),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) with which the tag is associated, for example: <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>.',
    ),
  ),
  'ResourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of resource with which the tag is associated. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Constructing an Amazon Redshift Amazon Resource Name (ARN)</a> in the Amazon Redshift Cluster Management Guide. </p>',
    ),
  ),
})
  .describe('A tag and its associated resource.')
  .configure({ ref: 'TaggedResource' })

export type TaggedResource = typeof TaggedResourceSchema.infer

export const TaggedResourceListSchema = type(type(TaggedResourceSchema).and('unknown'))
  .array()
  .configure({ ref: 'TaggedResourceList' })

export type TaggedResourceList = typeof TaggedResourceListSchema.infer

export const TaggedResourceListMessageSchema = type({
  'TaggedResources?': type(TaggedResourceListSchema).and(
    type('unknown').describe('A list of tags with their associated resources.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'TaggedResourceListMessage' })

export type TaggedResourceListMessage = typeof TaggedResourceListMessageSchema.infer

export const UsageLimitsSchema = type(UsageLimitSchema).array().configure({ ref: 'UsageLimits' })

export type UsageLimits = typeof UsageLimitsSchema.infer

export const UsageLimitListSchema = type({
  'UsageLimits?': type(UsageLimitsSchema).and(
    type('unknown').describe('Contains the output from the <a>DescribeUsageLimits</a> action. '),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
}).configure({ ref: 'UsageLimitList' })

export type UsageLimitList = typeof UsageLimitListSchema.infer

export const DisableSnapshotCopyResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'DisableSnapshotCopyResult',
})

export type DisableSnapshotCopyResult = typeof DisableSnapshotCopyResultSchema.infer

export const SnapshotCopyAlreadyDisabledFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyAlreadyDisabledFault',
})

export type SnapshotCopyAlreadyDisabledFault = typeof SnapshotCopyAlreadyDisabledFaultSchema.infer

export const BucketNotFoundFaultSchema = type('unknown').configure({ ref: 'BucketNotFoundFault' })

export type BucketNotFoundFault = typeof BucketNotFoundFaultSchema.infer

export const InsufficientS3BucketPolicyFaultSchema = type('unknown').configure({
  ref: 'InsufficientS3BucketPolicyFault',
})

export type InsufficientS3BucketPolicyFault = typeof InsufficientS3BucketPolicyFaultSchema.infer

export const InvalidS3KeyPrefixFaultSchema = type('unknown').configure({
  ref: 'InvalidS3KeyPrefixFault',
})

export type InvalidS3KeyPrefixFault = typeof InvalidS3KeyPrefixFaultSchema.infer

export const InvalidS3BucketNameFaultSchema = type('unknown').configure({
  ref: 'InvalidS3BucketNameFault',
})

export type InvalidS3BucketNameFault = typeof InvalidS3BucketNameFaultSchema.infer

export const EnableSnapshotCopyResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'EnableSnapshotCopyResult',
})

export type EnableSnapshotCopyResult = typeof EnableSnapshotCopyResultSchema.infer

export const IncompatibleOrderableOptionsSchema = type('unknown').configure({
  ref: 'IncompatibleOrderableOptions',
})

export type IncompatibleOrderableOptions = typeof IncompatibleOrderableOptionsSchema.infer

export const CopyToRegionDisabledFaultSchema = type('unknown').configure({
  ref: 'CopyToRegionDisabledFault',
})

export type CopyToRegionDisabledFault = typeof CopyToRegionDisabledFaultSchema.infer

export const SnapshotCopyAlreadyEnabledFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyAlreadyEnabledFault',
})

export type SnapshotCopyAlreadyEnabledFault = typeof SnapshotCopyAlreadyEnabledFaultSchema.infer

export const UnknownSnapshotCopyRegionFaultSchema = type('unknown').configure({
  ref: 'UnknownSnapshotCopyRegionFault',
})

export type UnknownSnapshotCopyRegionFault = typeof UnknownSnapshotCopyRegionFaultSchema.infer

export const SensitiveStringSchema = type('string').configure({ ref: 'SensitiveString' })

export type SensitiveString = typeof SensitiveStringSchema.infer

export const ClusterCredentialsSchema = type({
  'DbUser?': type(StringSchema).and(
    type('unknown').describe(
      'A database user name that is authorized to log on to the database <code>DbName</code> using the password <code>DbPassword</code>. If the specified DbUser exists in the database, the new user name has the same database permissions as the the user named in DbUser. By default, the user is added to PUBLIC. If the <code>DbGroups</code> parameter is specifed, <code>DbUser</code> is added to the listed groups for any sessions created using these credentials.',
    ),
  ),
  'DbPassword?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'A temporary password that authorizes the user name returned by <code>DbUser</code> to log on to the database <code>DbName</code>. ',
    ),
  ),
  'Expiration?': type(TStampSchema).and(
    type('unknown').describe('The date and time the password in <code>DbPassword</code> expires.'),
  ),
})
  .describe('Temporary credentials with authorization to log on to an Amazon Redshift database. ')
  .configure({ ref: 'ClusterCredentials' })

export type ClusterCredentials = typeof ClusterCredentialsSchema.infer

export const ClusterExtendedCredentialsSchema = type({
  'DbUser?': type(StringSchema).and(
    type('unknown').describe(
      'A database user name that you provide when you connect to a database. The database user is mapped 1:1 to the source IAM identity. ',
    ),
  ),
  'DbPassword?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'A temporary password that you provide when you connect to a database.',
    ),
  ),
  'Expiration?': type(TStampSchema).and(
    type('unknown').describe(
      'The time (UTC) when the temporary password expires. After this timestamp, a log in with the temporary password fails.',
    ),
  ),
  'NextRefreshTime?': type(TStampSchema).and(type('unknown').describe('Reserved for future use.')),
}).configure({ ref: 'ClusterExtendedCredentials' })

export type ClusterExtendedCredentials = typeof ClusterExtendedCredentialsSchema.infer

export const ReservedNodeConfigurationOptionSchema = type({
  'SourceReservedNode?': ReservedNodeSchema,
  'TargetReservedNodeCount?': type(IntegerSchema).and(
    type('unknown').describe('The target reserved-node count.'),
  ),
  'TargetReservedNodeOffering?': ReservedNodeOfferingSchema,
})
  .describe(
    "Details for a reserved-node exchange. Examples include the node type for a reserved node, the price for a node, the node's state, and other details.",
  )
  .configure({ ref: 'ReservedNodeConfigurationOption' })

export type ReservedNodeConfigurationOption = typeof ReservedNodeConfigurationOptionSchema.infer

export const ReservedNodeConfigurationOptionListSchema = type(
  type(ReservedNodeConfigurationOptionSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'ReservedNodeConfigurationOptionList' })

export type ReservedNodeConfigurationOptionList =
  typeof ReservedNodeConfigurationOptionListSchema.infer

export const GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request.',
    ),
  ),
  'ReservedNodeConfigurationOptionList?': type(ReservedNodeConfigurationOptionListSchema).and(
    type('unknown').describe(
      'the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node. Details include the node type, the price, the node count, and the offering type.',
    ),
  ),
}).configure({ ref: 'GetReservedNodeExchangeConfigurationOptionsOutputMessage' })

export type GetReservedNodeExchangeConfigurationOptionsOutputMessage =
  typeof GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema.infer

export const GetReservedNodeExchangeOfferingsOutputMessageSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>GetReservedNodeExchangeOfferings</code> request exceed the value specified in MaxRecords, Amazon Redshift returns a value in the marker field of the response. You can retrieve the next set of response records by providing the returned marker value in the marker parameter and retrying the request. ',
    ),
  ),
  'ReservedNodeOfferings?': type(ReservedNodeOfferingListSchema).and(
    type('unknown').describe('Returns an array of <a>ReservedNodeOffering</a> objects.'),
  ),
}).configure({ ref: 'GetReservedNodeExchangeOfferingsOutputMessage' })

export type GetReservedNodeExchangeOfferingsOutputMessage =
  typeof GetReservedNodeExchangeOfferingsOutputMessageSchema.infer

export const ModifyAquaOutputMessageSchema = type({
  'AquaConfiguration?': type(AquaConfigurationSchema).and(
    type('unknown').describe(
      'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    ),
  ),
}).configure({ ref: 'ModifyAquaOutputMessage' })

export type ModifyAquaOutputMessage = typeof ModifyAquaOutputMessageSchema.infer

export const ModifyAuthenticationProfileResultSchema = type({
  'AuthenticationProfileName?': type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile that was replaced.'),
  ),
  'AuthenticationProfileContent?': type(StringSchema).and(
    type('unknown').describe('The updated content of the authentication profile in JSON format.'),
  ),
}).configure({ ref: 'ModifyAuthenticationProfileResult' })

export type ModifyAuthenticationProfileResult = typeof ModifyAuthenticationProfileResultSchema.infer

export const ModifyClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ModifyClusterResult',
})

export type ModifyClusterResult = typeof ModifyClusterResultSchema.infer

export const UnsupportedOptionFaultSchema = type('unknown').configure({
  ref: 'UnsupportedOptionFault',
})

export type UnsupportedOptionFault = typeof UnsupportedOptionFaultSchema.infer

export const TableLimitExceededFaultSchema = type('unknown').configure({
  ref: 'TableLimitExceededFault',
})

export type TableLimitExceededFault = typeof TableLimitExceededFaultSchema.infer

export const ModifyClusterDbRevisionResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ModifyClusterDbRevisionResult',
})

export type ModifyClusterDbRevisionResult = typeof ModifyClusterDbRevisionResultSchema.infer

export const ClusterOnLatestRevisionFaultSchema = type('unknown').configure({
  ref: 'ClusterOnLatestRevisionFault',
})

export type ClusterOnLatestRevisionFault = typeof ClusterOnLatestRevisionFaultSchema.infer

export const ModifyClusterIamRolesResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ModifyClusterIamRolesResult',
})

export type ModifyClusterIamRolesResult = typeof ModifyClusterIamRolesResultSchema.infer

export const ModifyClusterMaintenanceResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ModifyClusterMaintenanceResult',
})

export type ModifyClusterMaintenanceResult = typeof ModifyClusterMaintenanceResultSchema.infer

export const ClusterParameterGroupNameMessageSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group.'),
  ),
  'ParameterGroupStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the parameter group. For example, if you made a change to a parameter group name-value pair, then the change could be pending a reboot of an associated cluster.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ClusterParameterGroupNameMessage' })

export type ClusterParameterGroupNameMessage = typeof ClusterParameterGroupNameMessageSchema.infer

export const ModifyClusterSnapshotResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'ModifyClusterSnapshotResult',
})

export type ModifyClusterSnapshotResult = typeof ModifyClusterSnapshotResultSchema.infer

export const ModifyClusterSubnetGroupResultSchema = type({
  'ClusterSubnetGroup?': ClusterSubnetGroupSchema,
}).configure({ ref: 'ModifyClusterSubnetGroupResult' })

export type ModifyClusterSubnetGroupResult = typeof ModifyClusterSubnetGroupResultSchema.infer

export const SubnetAlreadyInUseSchema = type('unknown').configure({ ref: 'SubnetAlreadyInUse' })

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUseSchema.infer

export const ModifyEventSubscriptionResultSchema = type({
  'EventSubscription?': EventSubscriptionSchema,
}).configure({ ref: 'ModifyEventSubscriptionResult' })

export type ModifyEventSubscriptionResult = typeof ModifyEventSubscriptionResultSchema.infer

export const ModifySnapshotCopyRetentionPeriodResultSchema = type({
  'Cluster?': ClusterSchema,
}).configure({ ref: 'ModifySnapshotCopyRetentionPeriodResult' })

export type ModifySnapshotCopyRetentionPeriodResult =
  typeof ModifySnapshotCopyRetentionPeriodResultSchema.infer

export const SnapshotCopyDisabledFaultSchema = type('unknown').configure({
  ref: 'SnapshotCopyDisabledFault',
})

export type SnapshotCopyDisabledFault = typeof SnapshotCopyDisabledFaultSchema.infer

export const SnapshotScheduleUpdateInProgressFaultSchema = type('unknown').configure({
  ref: 'SnapshotScheduleUpdateInProgressFault',
})

export type SnapshotScheduleUpdateInProgressFault =
  typeof SnapshotScheduleUpdateInProgressFaultSchema.infer

export const PauseClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'PauseClusterResult',
})

export type PauseClusterResult = typeof PauseClusterResultSchema.infer

export const PurchaseReservedNodeOfferingResultSchema = type({
  'ReservedNode?': ReservedNodeSchema,
}).configure({ ref: 'PurchaseReservedNodeOfferingResult' })

export type PurchaseReservedNodeOfferingResult =
  typeof PurchaseReservedNodeOfferingResultSchema.infer

export const ReservedNodeQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'ReservedNodeQuotaExceededFault',
})

export type ReservedNodeQuotaExceededFault = typeof ReservedNodeQuotaExceededFaultSchema.infer

export const RebootClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'RebootClusterResult',
})

export type RebootClusterResult = typeof RebootClusterResultSchema.infer

export const ResizeClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ResizeClusterResult',
})

export type ResizeClusterResult = typeof ResizeClusterResultSchema.infer

export const RestoreFromClusterSnapshotResultSchema = type({ 'Cluster?': ClusterSchema }).configure(
  { ref: 'RestoreFromClusterSnapshotResult' },
)

export type RestoreFromClusterSnapshotResult = typeof RestoreFromClusterSnapshotResultSchema.infer

export const InvalidRestoreFaultSchema = type('unknown').configure({ ref: 'InvalidRestoreFault' })

export type InvalidRestoreFault = typeof InvalidRestoreFaultSchema.infer

export const RestoreTableFromClusterSnapshotResultSchema = type({
  'TableRestoreStatus?': TableRestoreStatusSchema,
}).configure({ ref: 'RestoreTableFromClusterSnapshotResult' })

export type RestoreTableFromClusterSnapshotResult =
  typeof RestoreTableFromClusterSnapshotResultSchema.infer

export const InProgressTableRestoreQuotaExceededFaultSchema = type('unknown').configure({
  ref: 'InProgressTableRestoreQuotaExceededFault',
})

export type InProgressTableRestoreQuotaExceededFault =
  typeof InProgressTableRestoreQuotaExceededFaultSchema.infer

export const InvalidTableRestoreArgumentFaultSchema = type('unknown').configure({
  ref: 'InvalidTableRestoreArgumentFault',
})

export type InvalidTableRestoreArgumentFault = typeof InvalidTableRestoreArgumentFaultSchema.infer

export const ResumeClusterResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'ResumeClusterResult',
})

export type ResumeClusterResult = typeof ResumeClusterResultSchema.infer

export const RevokeClusterSecurityGroupIngressResultSchema = type({
  'ClusterSecurityGroup?': ClusterSecurityGroupSchema,
}).configure({ ref: 'RevokeClusterSecurityGroupIngressResult' })

export type RevokeClusterSecurityGroupIngressResult =
  typeof RevokeClusterSecurityGroupIngressResultSchema.infer

export const AuthorizationNotFoundFaultSchema = type('unknown').configure({
  ref: 'AuthorizationNotFoundFault',
})

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFaultSchema.infer

export const EndpointAuthorizationNotFoundFaultSchema = type('unknown').configure({
  ref: 'EndpointAuthorizationNotFoundFault',
})

export type EndpointAuthorizationNotFoundFault =
  typeof EndpointAuthorizationNotFoundFaultSchema.infer

export const RevokeSnapshotAccessResultSchema = type({ 'Snapshot?': SnapshotSchema }).configure({
  ref: 'RevokeSnapshotAccessResult',
})

export type RevokeSnapshotAccessResult = typeof RevokeSnapshotAccessResultSchema.infer

export const RotateEncryptionKeyResultSchema = type({ 'Cluster?': ClusterSchema }).configure({
  ref: 'RotateEncryptionKeyResult',
})

export type RotateEncryptionKeyResult = typeof RotateEncryptionKeyResultSchema.infer

export const AcceptReservedNodeExchangeInputMessageSchema = type({
  ReservedNodeId: type(StringSchema).and(
    type('unknown').describe(
      'A string representing the node identifier of the DC1 Reserved Node to be exchanged.',
    ),
  ),
  TargetReservedNodeOfferingId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the DC2 Reserved Node offering to be used for the exchange. You can obtain the value for the parameter by calling <a>GetReservedNodeExchangeOfferings</a> ',
    ),
  ),
}).configure({ ref: 'AcceptReservedNodeExchangeInputMessage' })

export type AcceptReservedNodeExchangeInputMessage =
  typeof AcceptReservedNodeExchangeInputMessageSchema.infer

export const ActionTypeSchema = type(
  "'restore-cluster' | 'recommend-node-config' | 'resize-cluster'",
).configure({ ref: 'ActionType' })

export type ActionType = typeof ActionTypeSchema.infer

export const AssociateDataShareConsumerMessageSchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the datashare that the consumer is to use with the account or the namespace.',
    ),
  ),
  'AssociateEntireAccount?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies whether the datashare is associated with the entire account.',
    ),
  ),
  'ConsumerArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the consumer that is associated with the datashare.',
    ),
  ),
  'ConsumerRegion?': type(StringSchema).and(
    type('unknown').describe(
      'From a datashare consumer account, associates a datashare with all existing and future namespaces in the specified Amazon Web Services Region.',
    ),
  ),
}).configure({ ref: 'AssociateDataShareConsumerMessage' })

export type AssociateDataShareConsumerMessage = typeof AssociateDataShareConsumerMessageSchema.infer

export const AttributeNameListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'AttributeNameList' })

export type AttributeNameList = typeof AttributeNameListSchema.infer

export const AuthorizeClusterSecurityGroupIngressMessageSchema = type({
  ClusterSecurityGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the security group to which the ingress rule is added.'),
  ),
  'CIDRIP?': type(StringSchema).and(
    type('unknown').describe('The IP range to be added the Amazon Redshift security group.'),
  ),
  'EC2SecurityGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The EC2 security group to be added the Amazon Redshift security group.',
    ),
  ),
  'EC2SecurityGroupOwnerId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account number of the owner of the security group specified by the <i>EC2SecurityGroupName</i> parameter. The Amazon Web Services Access Key ID is not an acceptable value. </p> <p>Example: <code>111122223333</code> </p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'AuthorizeClusterSecurityGroupIngressMessage' })

export type AuthorizeClusterSecurityGroupIngressMessage =
  typeof AuthorizeClusterSecurityGroupIngressMessageSchema.infer

export const AuthorizeDataShareMessageSchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the datashare that producers are to authorize sharing for.',
    ),
  ),
  ConsumerIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the data consumer that is authorized to access the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
    ),
  ),
}).configure({ ref: 'AuthorizeDataShareMessage' })

export type AuthorizeDataShareMessage = typeof AuthorizeDataShareMessageSchema.infer

export const AuthorizeEndpointAccessMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster identifier of the cluster to grant access to.'),
  ),
  Account: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID to grant access to.'),
  ),
  'VpcIds?': type(VpcIdentifierListSchema).and(
    type('unknown').describe('The virtual private cloud (VPC) identifiers to grant access to.'),
  ),
}).configure({ ref: 'AuthorizeEndpointAccessMessage' })

export type AuthorizeEndpointAccessMessage = typeof AuthorizeEndpointAccessMessageSchema.infer

export const AuthorizeSnapshotAccessMessageSchema = type({
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the snapshot the account is authorized to restore.',
    ),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot to authorize access to.',
    ),
  ),
  'SnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
    ),
  ),
  AccountWithRestoreAccess: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the Amazon Web Services account authorized to restore the specified snapshot.</p> <p>To share a snapshot with Amazon Web Services Support, specify amazon-redshift-support.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'AuthorizeSnapshotAccessMessage' })

export type AuthorizeSnapshotAccessMessage = typeof AuthorizeSnapshotAccessMessageSchema.infer

export const DeleteClusterSnapshotMessageListSchema = type(
  type(DeleteClusterSnapshotMessageSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'DeleteClusterSnapshotMessageList' })

export type DeleteClusterSnapshotMessageList = typeof DeleteClusterSnapshotMessageListSchema.infer

export const BatchDeleteClusterSnapshotsRequestSchema = type({
  Identifiers: type(DeleteClusterSnapshotMessageListSchema).and(
    type('unknown').describe('A list of identifiers for the snapshots that you want to delete.'),
  ),
}).configure({ ref: 'BatchDeleteClusterSnapshotsRequest' })

export type BatchDeleteClusterSnapshotsRequest =
  typeof BatchDeleteClusterSnapshotsRequestSchema.infer

export const BatchModifyClusterSnapshotsMessageSchema = type({
  SnapshotIdentifierList: type(SnapshotIdentifierListSchema).and(
    type('unknown').describe('A list of snapshot identifiers you want to modify.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If you specify the value -1, the manual snapshot is retained indefinitely.</p> <p>The number must be either -1 or an integer between 1 and 3,653.</p> <p>If you decrease the manual snapshot retention period from its current value, existing manual snapshots that fall outside of the new retention period will return an error. If you want to suppress the errors and delete the snapshots, use the force option. </p>',
    ),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether to override an exception if the retention period has passed. ',
    ),
  ),
}).configure({ ref: 'BatchModifyClusterSnapshotsMessage' })

export type BatchModifyClusterSnapshotsMessage =
  typeof BatchModifyClusterSnapshotsMessageSchema.infer

export const CancelResizeMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the cluster that you want to cancel a resize operation for.',
    ),
  ),
}).configure({ ref: 'CancelResizeMessage' })

export type CancelResizeMessage = typeof CancelResizeMessageSchema.infer

export const ClusterSecurityGroupNameListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'ClusterSecurityGroupNameList' })

export type ClusterSecurityGroupNameList = typeof ClusterSecurityGroupNameListSchema.infer

export const CopyClusterSnapshotMessageSchema = type({
  SourceSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier for the source snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid automated snapshot whose state is <code>available</code>.</p> </li> </ul>',
    ),
  ),
  'SourceSnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid cluster.</p> </li> </ul>',
    ),
  ),
  TargetSnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier given to the new manual snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for the Amazon Web Services account that is making the request.</p> </li> </ul>',
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'CopyClusterSnapshotMessage' })

export type CopyClusterSnapshotMessage = typeof CopyClusterSnapshotMessageSchema.infer

export const CreateAuthenticationProfileMessageSchema = type({
  AuthenticationProfileName: type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile to be created.'),
  ),
  AuthenticationProfileContent: type(StringSchema).and(
    type('unknown').describe(
      'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
    ),
  ),
}).configure({ ref: 'CreateAuthenticationProfileMessage' })

export type CreateAuthenticationProfileMessage =
  typeof CreateAuthenticationProfileMessageSchema.infer

export const VpcSecurityGroupIdListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'VpcSecurityGroupIdList' })

export type VpcSecurityGroupIdList = typeof VpcSecurityGroupIdListSchema.infer

export const IamRoleArnListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'IamRoleArnList' })

export type IamRoleArnList = typeof IamRoleArnListSchema.infer

export const CreateClusterMessageSchema = type({
  'DBName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the first database to be created when the cluster is created.</p> <p>To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_creating_database.html">Create a Database</a> in the Amazon Redshift Database Developer Guide. </p> <p>Default: <code>dev</code> </p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>Must contain only lowercase letters.</p> </li> <li> <p>Cannot be a word that is reserved by the service. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
    ),
  ),
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. The identifier also appears in the Amazon Redshift console.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>myexamplecluster</code> </p>',
    ),
  ),
  'ClusterType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of the cluster. When cluster type is specified as</p> <ul> <li> <p> <code>single-node</code>, the <b>NumberOfNodes</b> parameter is not required.</p> </li> <li> <p> <code>multi-node</code>, the <b>NumberOfNodes</b> parameter is required.</p> </li> </ul> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p> <p>Default: <code>multi-node</code> </p>',
    ),
  ),
  NodeType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The node type to be provisioned for the cluster. For information about node types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
    ),
  ),
  MasterUsername: type(StringSchema).and(
    type('unknown').describe(
      '<p>The user name associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 - 128 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Must not contain a colon (:) or a slash (/).</p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
    ),
  ),
  MasterUserPassword: type(StringSchema).and(
    type('unknown').describe(
      '<p>The password associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
    ),
  ),
  'ClusterSecurityGroups?': type(ClusterSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p>',
    ),
  ),
  'ClusterSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a cluster subnet group to be associated with this cluster.</p> <p>If this parameter is not provided the resulting cluster will be deployed outside virtual private cloud (VPC).</p>',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. For example, if you have several EC2 instances running in a specific Availability Zone, then you might want the cluster to be provisioned in the same zone in order to decrease network latency.</p> <p>Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint.</p> <p>Example: <code>us-east-2d</code> </p> <p>Constraint: The specified Availability Zone must be in the same region as the current endpoint.</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: A 30-minute window selected at random from an 8-hour block of time per region, occurring on a random day of the week. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'ClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: <code>1</code> </p> <p>Constraints: Must be a value from 0 to 35.</p>",
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the cluster accepts incoming connections.</p> <p>The cluster is accessible only via the JDBC and ODBC connection strings. Part of the connection string requires the port on which the cluster will listen for incoming connections.</p> <p>Default: <code>5439</code> </p> <p>Valid Values: <code>1150-65535</code> </p>',
    ),
  ),
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version of the Amazon Redshift engine software that you want to deploy on the cluster.</p> <p>The version selected runs on all the nodes in the cluster.</p> <p>Constraints: Only version 1.0 is currently available.</p> <p>Example: <code>1.0</code> </p>',
    ),
  ),
  'AllowVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster.</p> <p>When a new major version of the Amazon Redshift engine is released, you can request that the service automatically apply upgrades during the maintenance window to the Amazon Redshift engine that is running on your cluster.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'NumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of compute nodes in the cluster. This parameter is required when the <b>ClusterType</b> parameter is specified as <code>multi-node</code>. </p> <p>For information about determining how many nodes you need, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>If you don\'t specify this parameter, you get a single-node cluster. When requesting a multi-node cluster, you must specify the number of nodes that you want in the cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints: Value must be at least 1 and no more than 100.</p>',
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the cluster can be accessed from a public network. ',
    ),
  ),
  'Encrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, the data in the cluster is encrypted at rest. </p> <p>Default: false</p>',
    ),
  ),
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
    ),
  ),
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
    ),
  ),
  'ElasticIp?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. Don\'t specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'AdditionalInfo?': type(StringSchema).and(type('unknown').describe('Reserved.')),
  'IamRoles?': type(IamRoleArnListSchema).and(
    type('unknown').describe(
      '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    ),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe(
      "An optional parameter for the name of the maintenance track for the cluster. If you don't provide a maintenance track name, the cluster is assigned to the <code>current</code> track.",
    ),
  ),
  'SnapshotScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the snapshot schedule.'),
  ),
  'AvailabilityZoneRelocation?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is created.',
    ),
  ),
  'AquaConfigurationStatus?': type(AquaConfigurationStatusSchema).and(
    type('unknown').describe(
      'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
  'DefaultIamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was created. ',
    ),
  ),
  'LoadSampleData?': type(StringSchema).and(
    type('unknown').describe(
      'A flag that specifies whether to load sample data once the cluster is created.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'CreateClusterMessage' })

export type CreateClusterMessage = typeof CreateClusterMessageSchema.infer

export const CreateClusterParameterGroupMessageSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique withing your Amazon Web Services account.</p> </li> </ul> <note> <p>This value is stored as a lower-case string.</p> </note>',
    ),
  ),
  ParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Redshift engine version to which the cluster parameter group applies. The cluster engine version determines the set of parameters.</p> <p>To get a list of valid parameter group family names, you can call <a>DescribeClusterParameterGroups</a>. By default, Amazon Redshift returns a list of all the parameter groups that are owned by your Amazon Web Services account, including the default parameter groups for each Amazon Redshift engine version. The parameter group family names associated with the default parameter groups provide you the valid values. For example, a valid family name is "redshift-1.0". </p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A description of the parameter group.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateClusterParameterGroupMessage' })

export type CreateClusterParameterGroupMessage =
  typeof CreateClusterParameterGroupMessageSchema.infer

export const CreateClusterSecurityGroupMessageSchema = type({
  ClusterSecurityGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the security group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all security groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesecuritygroup</code> </p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A description for the security group.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateClusterSecurityGroupMessage' })

export type CreateClusterSecurityGroupMessage = typeof CreateClusterSecurityGroupMessageSchema.infer

export const CreateClusterSnapshotMessageSchema = type({
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for the snapshot that you are requesting. This identifier must be unique for all snapshots within the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>',
    ),
  ),
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The cluster identifier for which you want a snapshot.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateClusterSnapshotMessage' })

export type CreateClusterSnapshotMessage = typeof CreateClusterSnapshotMessageSchema.infer

export const SubnetIdentifierListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'SubnetIdentifierList' })

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateClusterSubnetGroupMessageSchema = type({
  ClusterSubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the subnet group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all subnet groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesubnetgroup</code> </p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A description for the subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe(
      'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateClusterSubnetGroupMessage' })

export type CreateClusterSubnetGroupMessage = typeof CreateClusterSubnetGroupMessageSchema.infer

export const CreateEndpointAccessMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster identifier of the cluster to access.'),
  ),
  'ResourceOwner?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the owner of the cluster. This is only required if the cluster is in another Amazon Web Services account.',
    ),
  ),
  EndpointName: type(StringSchema).and(
    type('unknown').describe(
      "<p>The Redshift-managed VPC endpoint name.</p> <p>An endpoint name must contain 1-30 characters. Valid characters are A-Z, a-z, 0-9, and hyphen(-). The first character must be a letter. The name can't contain two consecutive hyphens or end with a hyphen.</p>",
    ),
  ),
  SubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      'The subnet group from which Amazon Redshift chooses the subnet to deploy the endpoint.',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The security group that defines the ports, protocols, and sources for inbound traffic that you are authorizing into your endpoint.',
    ),
  ),
}).configure({ ref: 'CreateEndpointAccessMessage' })

export type CreateEndpointAccessMessage = typeof CreateEndpointAccessMessageSchema.infer

export const CreateEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the event subscription to be created.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  SnsTopicArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
    ),
  ),
  'SourceIds?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
    ),
  ),
  'Severity?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A boolean value; set to <code>true</code> to activate the subscription, and set to <code>false</code> to create the subscription but not activate it. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateEventSubscriptionMessage' })

export type CreateEventSubscriptionMessage = typeof CreateEventSubscriptionMessageSchema.infer

export const CreateHsmClientCertificateMessageSchema = type({
  HsmClientCertificateIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier to be assigned to the new HSM client certificate that the cluster will use to connect to the HSM to use the database encryption keys.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateHsmClientCertificateMessage' })

export type CreateHsmClientCertificateMessage = typeof CreateHsmClientCertificateMessageSchema.infer

export const CreateHsmConfigurationMessageSchema = type({
  HsmConfigurationIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier to be assigned to the new Amazon Redshift HSM configuration.',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A text description of the HSM configuration to be created.'),
  ),
  HsmIpAddress: type(StringSchema).and(
    type('unknown').describe(
      'The IP address that the Amazon Redshift cluster must use to access the HSM.',
    ),
  ),
  HsmPartitionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
    ),
  ),
  HsmPartitionPassword: type(StringSchema).and(
    type('unknown').describe('The password required to access the HSM partition.'),
  ),
  HsmServerPublicCertificate: type(StringSchema).and(
    type('unknown').describe(
      'The HSMs public certificate file. When using Cloud HSM, the file name is server.pem.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('<p/>')
  .configure({ ref: 'CreateHsmConfigurationMessage' })

export type CreateHsmConfigurationMessage = typeof CreateHsmConfigurationMessageSchema.infer

export const CreateScheduledActionMessageSchema = type({
  ScheduledActionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the scheduled action. The name must be unique within an account. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  TargetAction: type(ScheduledActionTypeSchema).and(
    type('unknown').describe(
      'A JSON format string of the Amazon Redshift API operation with input parameters. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  Schedule: type(StringSchema).and(
    type('unknown').describe(
      'The schedule in <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
    ),
  ),
  IamRole: type(StringSchema).and(
    type('unknown').describe(
      'The IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  'ScheduledActionDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the scheduled action. '),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The start time in UTC of the scheduled action. Before this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>.',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The end time in UTC of the scheduled action. After this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  'Enable?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If true, the schedule is enabled. If false, the scheduled action does not trigger. For more information about <code>state</code> of the scheduled action, see <a>ScheduledAction</a>. ',
    ),
  ),
}).configure({ ref: 'CreateScheduledActionMessage' })

export type CreateScheduledActionMessage = typeof CreateScheduledActionMessageSchema.infer

export const CreateSnapshotCopyGrantMessageSchema = type({
  SnapshotCopyGrantName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the snapshot copy grant. This name must be unique in the region for the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the encrypted symmetric key to which to grant Amazon Redshift permission. If no key is specified, the default key is used.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
})
  .describe('The result of the <code>CreateSnapshotCopyGrant</code> action.')
  .configure({ ref: 'CreateSnapshotCopyGrantMessage' })

export type CreateSnapshotCopyGrantMessage = typeof CreateSnapshotCopyGrantMessageSchema.infer

export const CreateSnapshotScheduleMessageSchema = type({
  'ScheduleDefinitions?': type(ScheduleDefinitionListSchema).and(
    type('unknown').describe(
      'The definition of the snapshot schedule. The definition is made up of schedule expressions, for example "cron(30 12 *)" or "rate(12 hours)". ',
    ),
  ),
  'ScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique identifier for a snapshot schedule. Only alphanumeric characters are allowed for the identifier.',
    ),
  ),
  'ScheduleDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the snapshot schedule.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An optional set of tags you can use to search for the schedule.'),
  ),
  'DryRun?': type(BooleanOptionalSchema).and(type('unknown').describe('<p/>')),
  'NextInvocations?': type(IntegerOptionalSchema).and(type('unknown').describe('<p/>')),
}).configure({ ref: 'CreateSnapshotScheduleMessage' })

export type CreateSnapshotScheduleMessage = typeof CreateSnapshotScheduleMessageSchema.infer

export const CreateTagsMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) to which you want to add the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'One or more name/value pairs to add as tags to the specified resource. Each tag name is passed in with the parameter <code>Key</code> and the corresponding value is passed in with the parameter <code>Value</code>. The <code>Key</code> and <code>Value</code> parameters are separated by a comma (,). Separate multiple tags with a space. For example, <code>--tags "Key"="owner","Value"="admin" "Key"="environment","Value"="test" "Key"="version","Value"="1.0"</code>. ',
    ),
  ),
})
  .describe('Contains the output from the <code>CreateTags</code> action. ')
  .configure({ ref: 'CreateTagsMessage' })

export type CreateTagsMessage = typeof CreateTagsMessageSchema.infer

export const CreateUsageLimitMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster that you want to limit usage.'),
  ),
  FeatureType: type(UsageLimitFeatureTypeSchema).and(
    type('unknown').describe('The Amazon Redshift feature that you want to limit.'),
  ),
  LimitType: type(UsageLimitLimitTypeSchema).and(
    type('unknown').describe(
      'The type of limit. Depending on the feature type, this can be based on a time duration or data size. If <code>FeatureType</code> is <code>spectrum</code>, then <code>LimitType</code> must be <code>data-scanned</code>. If <code>FeatureType</code> is <code>concurrency-scaling</code>, then <code>LimitType</code> must be <code>time</code>. If <code>FeatureType</code> is <code>cross-region-datasharing</code>, then <code>LimitType</code> must be <code>data-scanned</code>. ',
    ),
  ),
  Amount: type(LongSchema).and(
    type('unknown').describe(
      'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB). The value must be a positive number. ',
    ),
  ),
  'Period?': type(UsageLimitPeriodSchema).and(
    type('unknown').describe(
      'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
    ),
  ),
  'BreachAction?': type(UsageLimitBreachActionSchema).and(
    type('unknown').describe(
      'The action that Amazon Redshift takes when the limit is reached. The default is log. For more information about this parameter, see <a>UsageLimit</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag instances.')),
}).configure({ ref: 'CreateUsageLimitMessage' })

export type CreateUsageLimitMessage = typeof CreateUsageLimitMessageSchema.infer

export const DataShareStatusForConsumerSchema = type("'ACTIVE' | 'AVAILABLE'").configure({
  ref: 'DataShareStatusForConsumer',
})

export type DataShareStatusForConsumer = typeof DataShareStatusForConsumerSchema.infer

export const DataShareStatusForProducerSchema = type(
  "'ACTIVE' | 'AUTHORIZED' | 'PENDING_AUTHORIZATION' | 'DEAUTHORIZED' | 'REJECTED'",
).configure({ ref: 'DataShareStatusForProducer' })

export type DataShareStatusForProducer = typeof DataShareStatusForProducerSchema.infer

export const DbGroupListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'DbGroupList' })

export type DbGroupList = typeof DbGroupListSchema.infer

export const DeauthorizeDataShareMessageSchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the datashare to remove authorization from.',
    ),
  ),
  ConsumerIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the data consumer that is to have authorization removed from the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
    ),
  ),
}).configure({ ref: 'DeauthorizeDataShareMessage' })

export type DeauthorizeDataShareMessage = typeof DeauthorizeDataShareMessageSchema.infer

export const DeleteAuthenticationProfileMessageSchema = type({
  AuthenticationProfileName: type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile to delete.'),
  ),
}).configure({ ref: 'DeleteAuthenticationProfileMessage' })

export type DeleteAuthenticationProfileMessage =
  typeof DeleteAuthenticationProfileMessageSchema.infer

export const DeleteClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must contain lowercase characters.</p> </li> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'SkipFinalClusterSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Determines whether a final snapshot of the cluster is created before Amazon Redshift deletes the cluster. If <code>true</code>, a final cluster snapshot is not created. If <code>false</code>, a final cluster snapshot is created before the cluster is deleted. </p> <note> <p>The <i>FinalClusterSnapshotIdentifier</i> parameter must be specified if <i>SkipFinalClusterSnapshot</i> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
    ),
  ),
  'FinalClusterSnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the final snapshot that is to be created immediately before deleting the cluster. If this parameter is provided, <i>SkipFinalClusterSnapshot</i> must be <code>false</code>. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'FinalClusterSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteClusterMessage' })

export type DeleteClusterMessage = typeof DeleteClusterMessageSchema.infer

export const DeleteClusterParameterGroupMessageSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter group to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>Cannot delete a default cluster parameter group.</p> </li> </ul>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteClusterParameterGroupMessage' })

export type DeleteClusterParameterGroupMessage =
  typeof DeleteClusterParameterGroupMessageSchema.infer

export const DeleteClusterSecurityGroupMessageSchema = type({
  ClusterSecurityGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster security group to be deleted.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteClusterSecurityGroupMessage' })

export type DeleteClusterSecurityGroupMessage = typeof DeleteClusterSecurityGroupMessageSchema.infer

export const DeleteClusterSubnetGroupMessageSchema = type({
  ClusterSubnetGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster subnet group name to be deleted.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteClusterSubnetGroupMessage' })

export type DeleteClusterSubnetGroupMessage = typeof DeleteClusterSubnetGroupMessageSchema.infer

export const DeleteEndpointAccessMessageSchema = type({
  EndpointName: type(StringSchema).and(
    type('unknown').describe('The Redshift-managed VPC endpoint to delete.'),
  ),
}).configure({ ref: 'DeleteEndpointAccessMessage' })

export type DeleteEndpointAccessMessage = typeof DeleteEndpointAccessMessageSchema.infer

export const DeleteEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Redshift event notification subscription to be deleted.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteEventSubscriptionMessage' })

export type DeleteEventSubscriptionMessage = typeof DeleteEventSubscriptionMessageSchema.infer

export const DeleteHsmClientCertificateMessageSchema = type({
  HsmClientCertificateIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the HSM client certificate to be deleted.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteHsmClientCertificateMessage' })

export type DeleteHsmClientCertificateMessage = typeof DeleteHsmClientCertificateMessageSchema.infer

export const DeleteHsmConfigurationMessageSchema = type({
  HsmConfigurationIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Redshift HSM configuration to be deleted.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteHsmConfigurationMessage' })

export type DeleteHsmConfigurationMessage = typeof DeleteHsmConfigurationMessageSchema.infer

export const DeleteScheduledActionMessageSchema = type({
  ScheduledActionName: type(StringSchema).and(
    type('unknown').describe('The name of the scheduled action to delete. '),
  ),
}).configure({ ref: 'DeleteScheduledActionMessage' })

export type DeleteScheduledActionMessage = typeof DeleteScheduledActionMessageSchema.infer

export const DeleteSnapshotCopyGrantMessageSchema = type({
  SnapshotCopyGrantName: type(StringSchema).and(
    type('unknown').describe('The name of the snapshot copy grant to delete.'),
  ),
})
  .describe('The result of the <code>DeleteSnapshotCopyGrant</code> action.')
  .configure({ ref: 'DeleteSnapshotCopyGrantMessage' })

export type DeleteSnapshotCopyGrantMessage = typeof DeleteSnapshotCopyGrantMessageSchema.infer

export const DeleteSnapshotScheduleMessageSchema = type({
  ScheduleIdentifier: type(StringSchema).and(
    type('unknown').describe('A unique identifier of the snapshot schedule to delete.'),
  ),
}).configure({ ref: 'DeleteSnapshotScheduleMessage' })

export type DeleteSnapshotScheduleMessage = typeof DeleteSnapshotScheduleMessageSchema.infer

export const TagKeyListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const DeleteTagsMessageSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) from which you want to remove the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag key that you want to delete.'),
  ),
})
  .describe('Contains the output from the <code>DeleteTags</code> action. ')
  .configure({ ref: 'DeleteTagsMessage' })

export type DeleteTagsMessage = typeof DeleteTagsMessageSchema.infer

export const DeleteUsageLimitMessageSchema = type({
  UsageLimitId: type(StringSchema).and(
    type('unknown').describe('The identifier of the usage limit to delete.'),
  ),
}).configure({ ref: 'DeleteUsageLimitMessage' })

export type DeleteUsageLimitMessage = typeof DeleteUsageLimitMessageSchema.infer

export const DescribeAccountAttributesMessageSchema = type({
  'AttributeNames?': type(AttributeNameListSchema).and(
    type('unknown').describe('A list of attribute names.'),
  ),
}).configure({ ref: 'DescribeAccountAttributesMessage' })

export type DescribeAccountAttributesMessage = typeof DescribeAccountAttributesMessageSchema.infer

export const DescribeAuthenticationProfilesMessageSchema = type({
  'AuthenticationProfileName?': type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe(
      'The name of the authentication profile to describe. If not specified then all authentication profiles owned by the account are listed.',
    ),
  ),
}).configure({ ref: 'DescribeAuthenticationProfilesMessage' })

export type DescribeAuthenticationProfilesMessage =
  typeof DescribeAuthenticationProfilesMessageSchema.infer

export const DescribeClusterDbRevisionsMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique identifier for a cluster whose <code>ClusterDbRevisions</code> you are requesting. This parameter is case sensitive. All clusters defined for an account are returned by default.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified MaxRecords value, a value is returned in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Default: 100</p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>DescribeClusterDbRevisions</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <code>ClusterIdentifier</code> parameter, or the <code>marker</code> parameter, but not both.</p>',
    ),
  ),
}).configure({ ref: 'DescribeClusterDbRevisionsMessage' })

export type DescribeClusterDbRevisionsMessage = typeof DescribeClusterDbRevisionsMessageSchema.infer

export const TagValueListSchema = type(type(StringSchema).and('unknown'))
  .array()
  .configure({ ref: 'TagValueList' })

export type TagValueList = typeof TagValueListSchema.infer

export const DescribeClusterParameterGroupsMessageSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of a specific parameter group for which to return details. By default, details about all parameter groups and the default parameter group are returned.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameterGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching cluster parameter groups that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching cluster parameter groups that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterParameterGroupsMessage' })

export type DescribeClusterParameterGroupsMessage =
  typeof DescribeClusterParameterGroupsMessageSchema.infer

export const DescribeClusterParametersMessageSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of a cluster parameter group for which to return details.'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The parameter types to return. Specify <code>user</code> to show parameters that are different form the default. Similarly, specify <code>engine-default</code> to show parameters that are the same as the default parameter group. </p> <p>Default: All parameter types returned.</p> <p>Valid Values: <code>user</code> | <code>engine-default</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterParametersMessage' })

export type DescribeClusterParametersMessage = typeof DescribeClusterParametersMessageSchema.infer

export const DescribeClusterSecurityGroupsMessageSchema = type({
  'ClusterSecurityGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a cluster security group for which you are requesting details. You must specify either the <b>Marker</b> parameter or a <b>ClusterSecurityGroupName</b> parameter, but not both. </p> <p> Example: <code>securitygroup1</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSecurityGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You must specify either the <b>ClusterSecurityGroupName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching cluster security groups that are associated with the specified key or keys. For example, suppose that you have security groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching cluster security groups that are associated with the specified tag value or values. For example, suppose that you have security groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterSecurityGroupsMessage' })

export type DescribeClusterSecurityGroupsMessage =
  typeof DescribeClusterSecurityGroupsMessageSchema.infer

export const SnapshotSortingEntityListSchema = type(
  type(SnapshotSortingEntitySchema).and('unknown'),
)
  .array()
  .configure({ ref: 'SnapshotSortingEntityList' })

export type SnapshotSortingEntityList = typeof SnapshotSortingEntityListSchema.infer

export const DescribeClusterSnapshotsMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster which generated the requested snapshots.',
    ),
  ),
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The snapshot identifier of the snapshot about which to return information.',
    ),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe cluster snapshots.',
    ),
  ),
  'SnapshotType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of snapshots for which you are requesting information. By default, snapshots of all types are returned.</p> <p>Valid Values: <code>automated</code> | <code>manual</code> </p>',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>A value that requests only snapshots created at or after the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>A time value that requests only snapshots created at or before the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 500.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSnapshots</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'OwnerAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account used to create or copy the snapshot. Use this field to filter the results to snapshots owned by a particular account. To describe snapshots you own, either specify your Amazon Web Services account, or do not specify the parameter.',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching cluster snapshots that are associated with the specified key or keys. For example, suppose that you have snapshots that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching cluster snapshots that are associated with the specified tag value or values. For example, suppose that you have snapshots that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag values associated with them.',
    ),
  ),
  'ClusterExists?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>A value that indicates whether to return snapshots only for an existing cluster. You can perform table-level restore only by using a snapshot of an existing cluster, that is, a cluster that has not been deleted. Values for this parameter work as follows: </p> <ul> <li> <p>If <code>ClusterExists</code> is set to <code>true</code>, <code>ClusterIdentifier</code> is required.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> isn't specified, all snapshots associated with deleted clusters (orphaned snapshots) are returned. </p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for a deleted cluster, snapshots associated with that cluster are returned.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for an existing cluster, no snapshots are returned. </p> </li> </ul>",
    ),
  ),
  'SortingEntities?': type(SnapshotSortingEntityListSchema).and(type('unknown').describe('<p/>')),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterSnapshotsMessage' })

export type DescribeClusterSnapshotsMessage = typeof DescribeClusterSnapshotsMessageSchema.infer

export const DescribeClusterSubnetGroupsMessageSchema = type({
  'ClusterSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster subnet group for which information is requested.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSubnetGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching cluster subnet groups that are associated with the specified key or keys. For example, suppose that you have subnet groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching cluster subnet groups that are associated with the specified tag value or values. For example, suppose that you have subnet groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterSubnetGroupsMessage' })

export type DescribeClusterSubnetGroupsMessage =
  typeof DescribeClusterSubnetGroupsMessageSchema.infer

export const DescribeClusterTracksMessageSchema = type({
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe('The name of the maintenance track. '),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'An integer value for the maximum number of maintenance tracks to return.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeClusterTracks</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeClusterTracksMessage' })

export type DescribeClusterTracksMessage = typeof DescribeClusterTracksMessageSchema.infer

export const DescribeClusterVersionsMessageSchema = type({
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The specific cluster version to return.</p> <p>Example: <code>1.0</code> </p>',
    ),
  ),
  'ClusterParameterGroupFamily?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a specific cluster parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterVersions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClusterVersionsMessage' })

export type DescribeClusterVersionsMessage = typeof DescribeClusterVersionsMessageSchema.infer

export const DescribeClustersMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of a cluster whose properties you are requesting. This parameter is case sensitive.</p> <p>The default is that all clusters defined for an account are returned.</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>ClusterIdentifier</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching clusters that are associated with the specified key or keys. For example, suppose that you have clusters that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching clusters that are associated with the specified tag value or values. For example, suppose that you have clusters that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeClustersMessage' })

export type DescribeClustersMessage = typeof DescribeClustersMessageSchema.infer

export const DescribeDataSharesForConsumerMessageSchema = type({
  'ConsumerArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the consumer that returns in the list of datashares.',
    ),
  ),
  'Status?': type(DataShareStatusForConsumerSchema).and(
    type('unknown').describe(
      'An identifier giving the status of a datashare in the consumer cluster. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesForConsumerMessage' })

export type DescribeDataSharesForConsumerMessage =
  typeof DescribeDataSharesForConsumerMessageSchema.infer

export const DescribeDataSharesForProducerMessageSchema = type({
  'ProducerArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the producer that returns in the list of datashares.',
    ),
  ),
  'Status?': type(DataShareStatusForProducerSchema).and(
    type('unknown').describe(
      'An identifier giving the status of a datashare in the producer. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesForProducerMessage' })

export type DescribeDataSharesForProducerMessage =
  typeof DescribeDataSharesForProducerMessageSchema.infer

export const DescribeDataSharesMessageSchema = type({
  'DataShareArn?': type(StringSchema).and(
    type('unknown').describe('The identifier of the datashare to describe details of.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
}).configure({ ref: 'DescribeDataSharesMessage' })

export type DescribeDataSharesMessage = typeof DescribeDataSharesMessageSchema.infer

export const DescribeDefaultClusterParametersMessageSchema = type({
  ParameterGroupFamily: type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group family.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDefaultClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeDefaultClusterParametersMessage' })

export type DescribeDefaultClusterParametersMessage =
  typeof DescribeDefaultClusterParametersMessageSchema.infer

export const DescribeEndpointAccessMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster identifier associated with the described endpoint.'),
  ),
  'ResourceOwner?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the owner of the cluster.'),
  ),
  'EndpointName?': type(StringSchema).and(
    type('unknown').describe('The name of the endpoint to be described.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The virtual private cloud (VPC) identifier with access to the cluster.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
    ),
  ),
}).configure({ ref: 'DescribeEndpointAccessMessage' })

export type DescribeEndpointAccessMessage = typeof DescribeEndpointAccessMessageSchema.infer

export const DescribeEndpointAuthorizationMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster identifier of the cluster to access.'),
  ),
  'Account?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of either the cluster owner (grantor) or grantee. If <code>Grantee</code> parameter is true, then the <code>Account</code> value is of the grantor.',
    ),
  ),
  'Grantee?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Indicates whether to check authorization from a grantor or grantee point of view. If true, Amazon Redshift returns endpoint authorizations that you've been granted. If false (default), checks authorization from a grantor point of view.",
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
    ),
  ),
}).configure({ ref: 'DescribeEndpointAuthorizationMessage' })

export type DescribeEndpointAuthorizationMessage =
  typeof DescribeEndpointAuthorizationMessageSchema.infer

export const DescribeEventCategoriesMessageSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The source type, such as cluster or parameter group, to which the described event categories apply.</p> <p>Valid values: cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, and scheduled-action.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeEventCategoriesMessage' })

export type DescribeEventCategoriesMessage = typeof DescribeEventCategoriesMessageSchema.infer

export const DescribeEventSubscriptionsMessageSchema = type({
  'SubscriptionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Redshift event notification subscription to be described.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a DescribeEventSubscriptions request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching event notification subscriptions that are associated with the specified key or keys. For example, suppose that you have subscriptions that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching event notification subscriptions that are associated with the specified tag value or values. For example, suppose that you have subscriptions that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeEventSubscriptionsMessage' })

export type DescribeEventSubscriptionsMessage = typeof DescribeEventSubscriptionsMessageSchema.infer

export const DescribeEventsMessageSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the event source for which events will be returned. If this parameter is not specified, then all sources are included in the response.</p> <p>Constraints:</p> <p>If <i>SourceIdentifier</i> is supplied, <i>SourceType</i> must also be provided.</p> <ul> <li> <p>Specify a cluster identifier when <i>SourceType</i> is <code>cluster</code>.</p> </li> <li> <p>Specify a cluster security group name when <i>SourceType</i> is <code>cluster-security-group</code>.</p> </li> <li> <p>Specify a cluster parameter group name when <i>SourceType</i> is <code>cluster-parameter-group</code>.</p> </li> <li> <p>Specify a cluster snapshot identifier when <i>SourceType</i> is <code>cluster-snapshot</code>.</p> </li> </ul>',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      '<p>The event source to retrieve events for. If no value is specified, all events are returned.</p> <p>Constraints:</p> <p>If <i>SourceType</i> is supplied, <i>SourceIdentifier</i> must also be provided.</p> <ul> <li> <p>Specify <code>cluster</code> when <i>SourceIdentifier</i> is a cluster identifier.</p> </li> <li> <p>Specify <code>cluster-security-group</code> when <i>SourceIdentifier</i> is a cluster security group name.</p> </li> <li> <p>Specify <code>cluster-parameter-group</code> when <i>SourceIdentifier</i> is a cluster parameter group name.</p> </li> <li> <p>Specify <code>cluster-snapshot</code> when <i>SourceIdentifier</i> is a cluster snapshot identifier.</p> </li> </ul>',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
    ),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of minutes prior to the time of the request for which to retrieve events. For example, if the request is sent at 18:00 and you specify a duration of 60, then only events which have occurred after 17:00 will be returned.</p> <p>Default: <code>60</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeEvents</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeEventsMessage' })

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const DescribeHsmClientCertificatesMessageSchema = type({
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of a specific HSM client certificate for which you want information. If no identifier is specified, information is returned for all HSM client certificates owned by your Amazon Web Services account.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmClientCertificates</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching HSM client certificates that are associated with the specified key or keys. For example, suppose that you have HSM client certificates that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching HSM client certificates that are associated with the specified tag value or values. For example, suppose that you have HSM client certificates that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeHsmClientCertificatesMessage' })

export type DescribeHsmClientCertificatesMessage =
  typeof DescribeHsmClientCertificatesMessageSchema.infer

export const DescribeHsmConfigurationsMessageSchema = type({
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of a specific Amazon Redshift HSM configuration to be described. If no identifier is specified, information is returned for all HSM configurations owned by your Amazon Web Services account.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmConfigurations</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching HSM configurations that are associated with the specified key or keys. For example, suppose that you have HSM configurations that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching HSM configurations that are associated with the specified tag value or values. For example, suppose that you have HSM configurations that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeHsmConfigurationsMessage' })

export type DescribeHsmConfigurationsMessage = typeof DescribeHsmConfigurationsMessageSchema.infer

export const DescribeLoggingStatusMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster from which to get the logging status.</p> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeLoggingStatusMessage' })

export type DescribeLoggingStatusMessage = typeof DescribeLoggingStatusMessageSchema.infer

export const NodeConfigurationOptionsFilterListSchema = type(
  type(NodeConfigurationOptionsFilterSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'NodeConfigurationOptionsFilterList' })

export type NodeConfigurationOptionsFilterList =
  typeof NodeConfigurationOptionsFilterListSchema.infer

export const DescribeNodeConfigurationOptionsMessageSchema = type({
  ActionType: type(ActionTypeSchema).and(
    type('unknown').describe(
      'The action type to evaluate for possible node configurations. Specify "restore-cluster" to get configuration combinations based on an existing snapshot. Specify "recommend-node-config" to get configuration recommendations based on an existing cluster or snapshot. Specify "resize-cluster" to get configuration combinations for elastic resize based on an existing cluster. ',
    ),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster to evaluate for possible node configurations.',
    ),
  ),
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the snapshot to evaluate for possible node configurations.',
    ),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe node configuration.',
    ),
  ),
  'OwnerAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
    ),
  ),
  'Filters?': type(NodeConfigurationOptionsFilterListSchema).and(
    type('unknown').describe('A set of name, operator, and value items to filter the results.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeNodeConfigurationOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>500</code> </p> <p>Constraints: minimum 100, maximum 500.</p>',
    ),
  ),
}).configure({ ref: 'DescribeNodeConfigurationOptionsMessage' })

export type DescribeNodeConfigurationOptionsMessage =
  typeof DescribeNodeConfigurationOptionsMessageSchema.infer

export const DescribeOrderableClusterOptionsMessageSchema = type({
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The version filter value. Specify this parameter to show only the available offerings matching the specified version.</p> <p>Default: All versions.</p> <p>Constraints: Must be one of the version returned from <a>DescribeClusterVersions</a>.</p>',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe(
      'The node type filter value. Specify this parameter to show only the available offerings matching the specified node type.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeOrderableClusterOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeOrderableClusterOptionsMessage' })

export type DescribeOrderableClusterOptionsMessage =
  typeof DescribeOrderableClusterOptionsMessageSchema.infer

export const PartnerIntegrationAccountIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'PartnerIntegrationAccountId' })

export type PartnerIntegrationAccountId = typeof PartnerIntegrationAccountIdSchema.infer

export const PartnerIntegrationClusterIdentifierSchema = type('string')
  .and(/^[a-zA-Z0-9\-]+$/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'PartnerIntegrationClusterIdentifier' })

export type PartnerIntegrationClusterIdentifier =
  typeof PartnerIntegrationClusterIdentifierSchema.infer

export const DescribePartnersInputMessageSchema = type({
  AccountId: type(PartnerIntegrationAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the cluster.'),
  ),
  ClusterIdentifier: type(PartnerIntegrationClusterIdentifierSchema).and(
    type('unknown').describe(
      'The cluster identifier of the cluster whose partner integration is being described.',
    ),
  ),
  'DatabaseName?': type(PartnerIntegrationDatabaseNameSchema).and(
    type('unknown').describe(
      'The name of the database whose partner integration is being described. If database name is not specified, then all databases in the cluster are described.',
    ),
  ),
  'PartnerName?': type(PartnerIntegrationPartnerNameSchema).and(
    type('unknown').describe(
      'The name of the partner that is being described. If partner name is not specified, then all partner integrations are described.',
    ),
  ),
}).configure({ ref: 'DescribePartnersInputMessage' })

export type DescribePartnersInputMessage = typeof DescribePartnersInputMessageSchema.infer

export const DescribeReservedNodeExchangeStatusInputMessageSchema = type({
  'ReservedNodeId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the source reserved node in a reserved-node exchange request.',
    ),
  ),
  'ReservedNodeExchangeRequestId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the reserved-node exchange request.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
    ),
  ),
}).configure({ ref: 'DescribeReservedNodeExchangeStatusInputMessage' })

export type DescribeReservedNodeExchangeStatusInputMessage =
  typeof DescribeReservedNodeExchangeStatusInputMessageSchema.infer

export const DescribeReservedNodeOfferingsMessageSchema = type({
  'ReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for the offering.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodeOfferings</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeReservedNodeOfferingsMessage' })

export type DescribeReservedNodeOfferingsMessage =
  typeof DescribeReservedNodeOfferingsMessageSchema.infer

export const DescribeReservedNodesMessageSchema = type({
  'ReservedNodeId?': type(StringSchema).and(
    type('unknown').describe('Identifier for the node reservation.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodes</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeReservedNodesMessage' })

export type DescribeReservedNodesMessage = typeof DescribeReservedNodesMessageSchema.infer

export const DescribeResizeMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of a cluster whose resize progress you are requesting. This parameter is case-sensitive.</p> <p>By default, resize operations for all clusters defined for an Amazon Web Services account are returned.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeResizeMessage' })

export type DescribeResizeMessage = typeof DescribeResizeMessageSchema.infer

export const ScheduledActionTypeValuesSchema = type(
  "'ResizeCluster' | 'PauseCluster' | 'ResumeCluster'",
).configure({ ref: 'ScheduledActionTypeValues' })

export type ScheduledActionTypeValues = typeof ScheduledActionTypeValuesSchema.infer

export const ScheduledActionFilterListSchema = type(
  type(ScheduledActionFilterSchema).and('unknown'),
)
  .array()
  .configure({ ref: 'ScheduledActionFilterList' })

export type ScheduledActionFilterList = typeof ScheduledActionFilterListSchema.infer

export const DescribeScheduledActionsMessageSchema = type({
  'ScheduledActionName?': type(StringSchema).and(
    type('unknown').describe('The name of the scheduled action to retrieve. '),
  ),
  'TargetActionType?': type(ScheduledActionTypeValuesSchema).and(
    type('unknown').describe('The type of the scheduled actions to retrieve. '),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The start time in UTC of the scheduled actions to retrieve. Only active scheduled actions that have invocations after this time are retrieved.',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The end time in UTC of the scheduled action to retrieve. Only active scheduled actions that have invocations before this time are retrieved.',
    ),
  ),
  'Active?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If true, retrieve only active scheduled actions. If false, retrieve only disabled scheduled actions. ',
    ),
  ),
  'Filters?': type(ScheduledActionFilterListSchema).and(
    type('unknown').describe('List of scheduled action filters. '),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
}).configure({ ref: 'DescribeScheduledActionsMessage' })

export type DescribeScheduledActionsMessage = typeof DescribeScheduledActionsMessageSchema.infer

export const DescribeSnapshotCopyGrantsMessageSchema = type({
  'SnapshotCopyGrantName?': type(StringSchema).and(
    type('unknown').describe('The name of the snapshot copy grant.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('The result of the <code>DescribeSnapshotCopyGrants</code> action.')
  .configure({ ref: 'DescribeSnapshotCopyGrantsMessage' })

export type DescribeSnapshotCopyGrantsMessage = typeof DescribeSnapshotCopyGrantsMessageSchema.infer

export const DescribeSnapshotSchedulesMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the cluster whose snapshot schedules you want to view.',
    ),
  ),
  'ScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for a snapshot schedule.'),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe('The key value for a snapshot schedule tag.'),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe('The value corresponding to the key of the snapshot schedule tag.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value.',
    ),
  ),
}).configure({ ref: 'DescribeSnapshotSchedulesMessage' })

export type DescribeSnapshotSchedulesMessage = typeof DescribeSnapshotSchedulesMessageSchema.infer

export const DescribeTableRestoreStatusMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The Amazon Redshift cluster that the table is being restored to.'),
  ),
  'TableRestoreRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier of the table restore request to return status for. If you don't specify a <code>TableRestoreRequestId</code> value, then <code>DescribeTableRestoreStatus</code> returns the status of all in-progress table restore requests.",
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>DescribeTableRestoreStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeTableRestoreStatusMessage' })

export type DescribeTableRestoreStatusMessage = typeof DescribeTableRestoreStatusMessageSchema.infer

export const DescribeTagsMessageSchema = type({
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for which you want to describe the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
    ),
  ),
  'ResourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of resource with which you want to view tags. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> <li> <p>Snapshot copy grant</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Specifying Policy Elements: Actions, Effects, Resources, and Principals</a> in the Amazon Redshift Cluster Management Guide. </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeTagsMessage' })

export type DescribeTagsMessage = typeof DescribeTagsMessageSchema.infer

export const DescribeUsageLimitsMessageSchema = type({
  'UsageLimitId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the usage limit to describe.'),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster for which you want to describe usage limits.',
    ),
  ),
  'FeatureType?': type(UsageLimitFeatureTypeSchema).and(
    type('unknown').describe('The feature type for which you want to describe usage limits.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeUsageLimits</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
    ),
  ),
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A tag key or keys for which you want to return all matching usage limit objects that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the usage limit objects have either or both of these tag keys associated with them.',
    ),
  ),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A tag value or values for which you want to return all matching usage limit objects that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the usage limit objects that have either or both of these tag values associated with them.',
    ),
  ),
}).configure({ ref: 'DescribeUsageLimitsMessage' })

export type DescribeUsageLimitsMessage = typeof DescribeUsageLimitsMessageSchema.infer

export const DisableLoggingMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster on which logging is to be stopped.</p> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DisableLoggingMessage' })

export type DisableLoggingMessage = typeof DisableLoggingMessageSchema.infer

export const DisableSnapshotCopyMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the source cluster that you want to disable copying of snapshots to a destination region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DisableSnapshotCopyMessage' })

export type DisableSnapshotCopyMessage = typeof DisableSnapshotCopyMessageSchema.infer

export const DisassociateDataShareConsumerMessageSchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the datashare to remove association for. ',
    ),
  ),
  'DisassociateEntireAccount?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies whether association for the datashare is removed from the entire account.',
    ),
  ),
  'ConsumerArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the consumer that association for the datashare is removed from.',
    ),
  ),
  'ConsumerRegion?': type(StringSchema).and(
    type('unknown').describe(
      'From a datashare consumer account, removes association of a datashare from all the existing and future namespaces in the specified Amazon Web Services Region.',
    ),
  ),
}).configure({ ref: 'DisassociateDataShareConsumerMessage' })

export type DisassociateDataShareConsumerMessage =
  typeof DisassociateDataShareConsumerMessageSchema.infer

export const EnableLoggingMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster on which logging is to be started.</p> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
  'BucketName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of an existing S3 bucket where the log files are to be stored.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same region as the cluster</p> </li> <li> <p>The cluster must have read bucket and put object permissions</p> </li> </ul>',
    ),
  ),
  'S3KeyPrefix?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The prefix applied to the log file names.</p> <p>Constraints:</p> <ul> <li> <p>Cannot exceed 512 characters</p> </li> <li> <p>Cannot contain spaces( ), double quotes ("), single quotes (\'), a backslash (\\), or control characters. The hexadecimal codes for invalid characters are: </p> <ul> <li> <p>x00 to x20</p> </li> <li> <p>x22</p> </li> <li> <p>x27</p> </li> <li> <p>x5c</p> </li> <li> <p>x7f or larger</p> </li> </ul> </li> </ul>',
    ),
  ),
  'LogDestinationType?': type(LogDestinationTypeSchema).and(
    type('unknown').describe(
      'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
    ),
  ),
  'LogExports?': type(LogTypeListSchema).and(
    type('unknown').describe(
      'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'EnableLoggingMessage' })

export type EnableLoggingMessage = typeof EnableLoggingMessageSchema.infer

export const EnableSnapshotCopyMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the source cluster to copy snapshots from.</p> <p>Constraints: Must be the valid name of an existing cluster that does not already have cross-region snapshot copy enabled.</p>',
    ),
  ),
  DestinationRegion: type(StringSchema).and(
    type('unknown').describe(
      '<p>The destination Amazon Web Services Region that you want to copy snapshots to.</p> <p>Constraints: Must be the name of a valid Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region">Regions and Endpoints</a> in the Amazon Web Services General Reference. </p>',
    ),
  ),
  'RetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days to retain automated snapshots in the destination region after they are copied from the source region.</p> <p>Default: 7.</p> <p>Constraints: Must be at least 1 and no more than 35.</p>',
    ),
  ),
  'SnapshotCopyGrantName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the snapshot copy grant to use when snapshots of an Amazon Web Services KMS-encrypted cluster are copied to the destination region.',
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days to retain newly copied snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'EnableSnapshotCopyMessage' })

export type EnableSnapshotCopyMessage = typeof EnableSnapshotCopyMessageSchema.infer

export const GetClusterCredentialsMessageSchema = type({
  DbUser: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a database user. If a user name matching <code>DbUser</code> exists in the database, the temporary user credentials have the same permissions as the existing user. If <code>DbUser</code> doesn\'t exist in the database and <code>Autocreate</code> is <code>True</code>, a new user is created using the value for <code>DbUser</code> with PUBLIC permissions. If a database user matching the value for <code>DbUser</code> doesn\'t exist and <code>Autocreate</code> is <code>False</code>, then the command succeeds but the connection attempt will fail because the user doesn\'t exist in the database.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">CREATE USER</a> in the Amazon Redshift Database Developer Guide. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
    ),
  ),
  'DbName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of a database that <code>DbUser</code> is authorized to log on to. If <code>DbName</code> is not specified, <code>DbUser</code> can log on to any existing database.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
    ),
  ),
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the cluster that contains the database for which you are requesting credentials. This parameter is case sensitive.',
    ),
  ),
  'DurationSeconds?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of seconds until the returned temporary password expires.</p> <p>Constraint: minimum 900, maximum 3600.</p> <p>Default: 900</p>',
    ),
  ),
  'AutoCreate?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Create a database user with the name specified for the user named in <code>DbUser</code> if one does not exist.',
    ),
  ),
  'DbGroups?': type(DbGroupListSchema).and(
    type('unknown').describe(
      '<p>A list of the names of existing database groups that the user named in <code>DbUser</code> will join for the current session, in addition to any group memberships for an existing user. If not specified, a new user is added only to PUBLIC.</p> <p>Database group name constraints</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
    ),
  ),
})
  .describe('The request parameters to get cluster credentials.')
  .configure({ ref: 'GetClusterCredentialsMessage' })

export type GetClusterCredentialsMessage = typeof GetClusterCredentialsMessageSchema.infer

export const GetClusterCredentialsWithIAMMessageSchema = type({
  'DbName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the database for which you are requesting credentials. If the database name is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. If the database name is not specified, access to all databases is allowed.',
    ),
  ),
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the cluster that contains the database for which you are requesting credentials. ',
    ),
  ),
  'DurationSeconds?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of seconds until the returned temporary password expires.</p> <p>Range: 900-3600. Default: 900.</p>',
    ),
  ),
}).configure({ ref: 'GetClusterCredentialsWithIAMMessage' })

export type GetClusterCredentialsWithIAMMessage =
  typeof GetClusterCredentialsWithIAMMessageSchema.infer

export const ReservedNodeExchangeActionTypeSchema = type(
  "'restore-cluster' | 'resize-cluster'",
).configure({ ref: 'ReservedNodeExchangeActionType' })

export type ReservedNodeExchangeActionType = typeof ReservedNodeExchangeActionTypeSchema.infer

export const GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = type({
  ActionType: type(ReservedNodeExchangeActionTypeSchema).and(
    type('unknown').describe(
      'The action type of the reserved-node configuration. The action type can be an exchange initiated from either a snapshot or a resize.',
    ),
  ),
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the cluster that is the source for a reserved-node exchange.',
    ),
  ),
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the snapshot that is the source for the reserved-node exchange.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
    ),
  ),
}).configure({ ref: 'GetReservedNodeExchangeConfigurationOptionsInputMessage' })

export type GetReservedNodeExchangeConfigurationOptionsInputMessage =
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessageSchema.infer

export const GetReservedNodeExchangeOfferingsInputMessageSchema = type({
  ReservedNodeId: type(StringSchema).and(
    type('unknown').describe(
      'A string representing the node identifier for the DC1 Reserved Node to be exchanged.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'An integer setting the maximum number of ReservedNodeOfferings to retrieve.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A value that indicates the starting point for the next set of ReservedNodeOfferings.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'GetReservedNodeExchangeOfferingsInputMessage' })

export type GetReservedNodeExchangeOfferingsInputMessage =
  typeof GetReservedNodeExchangeOfferingsInputMessageSchema.infer

export const ModifyAquaInputMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the cluster to be modified.'),
  ),
  'AquaConfigurationStatus?': type(AquaConfigurationStatusSchema).and(
    type('unknown').describe(
      'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
}).configure({ ref: 'ModifyAquaInputMessage' })

export type ModifyAquaInputMessage = typeof ModifyAquaInputMessageSchema.infer

export const ModifyAuthenticationProfileMessageSchema = type({
  AuthenticationProfileName: type(AuthenticationProfileNameStringSchema).and(
    type('unknown').describe('The name of the authentication profile to replace.'),
  ),
  AuthenticationProfileContent: type(StringSchema).and(
    type('unknown').describe(
      'The new content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
    ),
  ),
}).configure({ ref: 'ModifyAuthenticationProfileMessage' })

export type ModifyAuthenticationProfileMessage =
  typeof ModifyAuthenticationProfileMessageSchema.infer

export const ModifyClusterDbRevisionMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of a cluster whose database revision you want to modify. </p> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
  RevisionTarget: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the database revision. You can retrieve this value from the response to the <a>DescribeClusterDbRevisions</a> request.',
    ),
  ),
}).configure({ ref: 'ModifyClusterDbRevisionMessage' })

export type ModifyClusterDbRevisionMessage = typeof ModifyClusterDbRevisionMessageSchema.infer

export const ModifyClusterIamRolesMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the cluster for which you want to associate or disassociate IAM roles.',
    ),
  ),
  'AddIamRoles?': type(IamRoleArnListSchema).and(
    type('unknown').describe(
      'Zero or more IAM roles to associate with the cluster. The roles must be in their Amazon Resource Name (ARN) format. ',
    ),
  ),
  'RemoveIamRoles?': type(IamRoleArnListSchema).and(
    type('unknown').describe(
      'Zero or more IAM roles in ARN format to disassociate from the cluster. ',
    ),
  ),
  'DefaultIamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifyClusterIamRolesMessage' })

export type ModifyClusterIamRolesMessage = typeof ModifyClusterIamRolesMessageSchema.infer

export const ModifyClusterMaintenanceMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe('A unique identifier for the cluster.'),
  ),
  'DeferMaintenance?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A boolean indicating whether to enable the deferred maintenance window. ',
    ),
  ),
  'DeferMaintenanceIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the deferred maintenance window.'),
  ),
  'DeferMaintenanceStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'A timestamp indicating the start time for the deferred maintenance window.',
    ),
  ),
  'DeferMaintenanceEndTime?': type(TStampSchema).and(
    type('unknown').describe(
      "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
    ),
  ),
  'DeferMaintenanceDuration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
    ),
  ),
}).configure({ ref: 'ModifyClusterMaintenanceMessage' })

export type ModifyClusterMaintenanceMessage = typeof ModifyClusterMaintenanceMessageSchema.infer

export const ModifyClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cluster to be modified.</p> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
  'ClusterType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new cluster type.</p> <p>When you submit your cluster resize request, your existing cluster goes into a read-only mode. After Amazon Redshift provisions a new cluster based on your resize requirements, there will be outage for a period while the old cluster is deleted and your connection is switched to the new cluster. You can use <a>DescribeResize</a> to track the progress of the resize request. </p> <p>Valid Values: <code> multi-node | single-node </code> </p>',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new node type of the cluster. If you specify a new node type, you must also specify the number of nodes parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
    ),
  ),
  'NumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The new number of nodes of the cluster. If you specify a new number of nodes, you must also specify the node type parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: Integer greater than <code>0</code>.</p>',
    ),
  ),
  'ClusterSecurityGroups?': type(ClusterSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of cluster security groups to be authorized on this cluster. This change is asynchronously applied as soon as possible.</p> <p>Security groups currently associated with the cluster, and not in the list of groups to apply, will be revoked from the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'A list of virtual private cloud (VPC) security groups to be associated with the cluster. This change is asynchronously applied as soon as possible.',
    ),
  ),
  'MasterUserPassword?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new password for the cluster admin user. This change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response. </p> <note> <p>Operations never return the password, so this operation provides a way to regain access to the admin user for a cluster if the password is lost.</p> </note> <p>Default: Uses existing setting.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
    ),
  ),
  'ClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the cluster parameter group to apply to this cluster. This change is applied only after the cluster is rebooted. To reboot a cluster use <a>RebootCluster</a>. </p> <p>Default: Uses existing setting.</p> <p>Constraints: The cluster parameter group must be in the same parameter group family that matches the cluster version.</p>',
    ),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>If you decrease the automated snapshot retention period from its current value, existing automated snapshots that fall outside of the new retention period will be immediately deleted.</p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: Uses existing setting.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The default for number of days that a newly created manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. This value doesn't retroactively change the retention periods of existing manual snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>",
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range (in UTC) during which system maintenance can occur, if necessary. If system maintenance is necessary during the window, it may result in an outage.</p> <p>This maintenance window change is made immediately. If the new maintenance window indicates the current time, there must be at least 120 minutes between the current time and end of the window in order to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi, for example <code>wed:07:30-wed:08:00</code>.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes.</p>',
    ),
  ),
  'ClusterVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new version number of the Amazon Redshift engine to upgrade to.</p> <p>For major version upgrades, if a non-default cluster parameter group is currently in use, a new cluster parameter group in the cluster parameter group family for the new version must be specified. The new cluster parameter group can be the default for that cluster parameter group family. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Example: <code>1.0</code> </p>',
    ),
  ),
  'AllowVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, major version upgrades will be applied automatically to the cluster during the maintenance window. </p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
    ),
  ),
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
    ),
  ),
  'NewClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The new identifier for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplecluster</code> </p>',
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the cluster can be accessed from a public network. Only clusters in VPCs can be set to be publicly available.',
    ),
  ),
  'ElasticIp?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe(
      'The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the <code>PendingModifiedValues</code> for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.',
    ),
  ),
  'Encrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the cluster is encrypted. If the value is encrypted (true) and you provide a value for the <code>KmsKeyId</code> parameter, we encrypt the cluster with the provided <code>KmsKeyId</code>. If you don't provide a <code>KmsKeyId</code>, we encrypt with the default key. </p> <p>If the value is not encrypted (false), then the cluster is decrypted. </p>",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
    ),
  ),
  'AvailabilityZoneRelocation?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The option to initiate relocation for an Amazon Redshift cluster to the target Availability Zone.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The option to change the port of an Amazon Redshift cluster.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifyClusterMessage' })

export type ModifyClusterMessage = typeof ModifyClusterMessageSchema.infer

export const ModifyClusterParameterGroupMessageSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the parameter group to be modified.'),
  ),
  Parameters: type(ParametersListSchema).and(
    type('unknown').describe(
      '<p>An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.</p> <p>For each parameter to be modified, you must supply at least the parameter name and parameter value; other name-value pairs of the parameter are optional.</p> <p>For the workload management (WLM) configuration, you must supply all the name-value pairs in the wlm_json_configuration parameter.</p>',
    ),
  ),
})
  .describe('Describes a modify cluster parameter group operation. ')
  .configure({ ref: 'ModifyClusterParameterGroupMessage' })

export type ModifyClusterParameterGroupMessage =
  typeof ModifyClusterParameterGroupMessageSchema.infer

export const ModifyClusterSnapshotMessageSchema = type({
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the snapshot whose setting you want to modify.'),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>If the manual snapshot falls outside of the new retention period, you can specify the force option to immediately delete the snapshot.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
    ),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean option to override an exception if the retention period has already passed.',
    ),
  ),
}).configure({ ref: 'ModifyClusterSnapshotMessage' })

export type ModifyClusterSnapshotMessage = typeof ModifyClusterSnapshotMessageSchema.infer

export const ModifyClusterSnapshotScheduleMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'A unique identifier for the cluster whose snapshot schedule you want to modify. ',
    ),
  ),
  'ScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'A unique alphanumeric identifier for the schedule that you want to associate with the cluster.',
    ),
  ),
  'DisassociateSchedule?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A boolean to indicate whether to remove the assoiciation between the cluster and the schedule.',
    ),
  ),
}).configure({ ref: 'ModifyClusterSnapshotScheduleMessage' })

export type ModifyClusterSnapshotScheduleMessage =
  typeof ModifyClusterSnapshotScheduleMessageSchema.infer

export const ModifyClusterSubnetGroupMessageSchema = type({
  ClusterSubnetGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the subnet group to be modified.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A text description of the subnet group to be modified.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe(
      'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifyClusterSubnetGroupMessage' })

export type ModifyClusterSubnetGroupMessage = typeof ModifyClusterSubnetGroupMessageSchema.infer

export const ModifyEndpointAccessMessageSchema = type({
  EndpointName: type(StringSchema).and(type('unknown').describe('The endpoint to be modified.')),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The complete list of VPC security groups associated with the endpoint after the endpoint is modified.',
    ),
  ),
}).configure({ ref: 'ModifyEndpointAccessMessage' })

export type ModifyEndpointAccessMessage = typeof ModifyEndpointAccessMessageSchema.infer

export const ModifyEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the modified Amazon Redshift event notification subscription.',
    ),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic to be used by the event notification subscription.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
    ),
  ),
  'SourceIds?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
    ),
  ),
  'Severity?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the subscription is enabled. <code>true</code> indicates the subscription is enabled ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifyEventSubscriptionMessage' })

export type ModifyEventSubscriptionMessage = typeof ModifyEventSubscriptionMessageSchema.infer

export const ModifyScheduledActionMessageSchema = type({
  ScheduledActionName: type(StringSchema).and(
    type('unknown').describe('The name of the scheduled action to modify. '),
  ),
  'TargetAction?': type(ScheduledActionTypeSchema).and(
    type('unknown').describe(
      'A modified JSON format of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  'Schedule?': type(StringSchema).and(
    type('unknown').describe(
      'A modified schedule in either <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
    ),
  ),
  'IamRole?': type(StringSchema).and(
    type('unknown').describe(
      'A different IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>.',
    ),
  ),
  'ScheduledActionDescription?': type(StringSchema).and(
    type('unknown').describe('A modified description of the scheduled action. '),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'A modified start time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      'A modified end time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
    ),
  ),
  'Enable?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A modified enable flag of the scheduled action. If true, the scheduled action is active. If false, the scheduled action is disabled. ',
    ),
  ),
}).configure({ ref: 'ModifyScheduledActionMessage' })

export type ModifyScheduledActionMessage = typeof ModifyScheduledActionMessageSchema.infer

export const ModifySnapshotCopyRetentionPeriodMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cluster for which you want to change the retention period for either automated or manual snapshots that are copied to a destination Amazon Web Services Region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
    ),
  ),
  RetentionPeriod: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of days to retain automated snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region.</p> <p>By default, this only changes the retention period of copied automated snapshots. </p> <p>If you decrease the retention period for automated snapshots that are copied to a destination Amazon Web Services Region, Amazon Redshift deletes any existing automated snapshots that were copied to the destination Amazon Web Services Region and that fall outside of the new retention period.</p> <p>Constraints: Must be at least 1 and no more than 35 for automated snapshots. </p> <p>If you specify the <code>manual</code> option, only newly copied manual snapshots will have the new retention period. </p> <p>If you specify the value of -1 newly copied manual snapshots are retained indefinitely.</p> <p>Constraints: The number of days must be either -1 or an integer between 1 and 3,653 for manual snapshots.</p>',
    ),
  ),
  'Manual?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifySnapshotCopyRetentionPeriodMessage' })

export type ModifySnapshotCopyRetentionPeriodMessage =
  typeof ModifySnapshotCopyRetentionPeriodMessageSchema.infer

export const ModifySnapshotScheduleMessageSchema = type({
  ScheduleIdentifier: type(StringSchema).and(
    type('unknown').describe('A unique alphanumeric identifier of the schedule to modify.'),
  ),
  ScheduleDefinitions: type(ScheduleDefinitionListSchema).and(
    type('unknown').describe(
      'An updated list of schedule definitions. A schedule definition is made up of schedule expressions, for example, "cron(30 12 *)" or "rate(12 hours)".',
    ),
  ),
}).configure({ ref: 'ModifySnapshotScheduleMessage' })

export type ModifySnapshotScheduleMessage = typeof ModifySnapshotScheduleMessageSchema.infer

export const ModifyUsageLimitMessageSchema = type({
  UsageLimitId: type(StringSchema).and(
    type('unknown').describe('The identifier of the usage limit to modify.'),
  ),
  'Amount?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The new limit amount. For more information about this parameter, see <a>UsageLimit</a>. ',
    ),
  ),
  'BreachAction?': type(UsageLimitBreachActionSchema).and(
    type('unknown').describe(
      'The new action that Amazon Redshift takes when the limit is reached. For more information about this parameter, see <a>UsageLimit</a>. ',
    ),
  ),
}).configure({ ref: 'ModifyUsageLimitMessage' })

export type ModifyUsageLimitMessage = typeof ModifyUsageLimitMessageSchema.infer

export const PartnerIntegrationInputMessageSchema = type({
  AccountId: type(PartnerIntegrationAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the cluster.'),
  ),
  ClusterIdentifier: type(PartnerIntegrationClusterIdentifierSchema).and(
    type('unknown').describe(
      'The cluster identifier of the cluster that receives data from the partner.',
    ),
  ),
  DatabaseName: type(PartnerIntegrationDatabaseNameSchema).and(
    type('unknown').describe('The name of the database that receives data from the partner.'),
  ),
  PartnerName: type(PartnerIntegrationPartnerNameSchema).and(
    type('unknown').describe('The name of the partner that is authorized to send data.'),
  ),
}).configure({ ref: 'PartnerIntegrationInputMessage' })

export type PartnerIntegrationInputMessage = typeof PartnerIntegrationInputMessageSchema.infer

export const PurchaseReservedNodeOfferingMessageSchema = type({
  ReservedNodeOfferingId: type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the reserved node offering you want to purchase.',
    ),
  ),
  'NodeCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of reserved nodes that you want to purchase.</p> <p>Default: <code>1</code> </p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'PurchaseReservedNodeOfferingMessage' })

export type PurchaseReservedNodeOfferingMessage =
  typeof PurchaseReservedNodeOfferingMessageSchema.infer

export const RebootClusterMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(type('unknown').describe('The cluster identifier.')),
})
  .describe('<p/>')
  .configure({ ref: 'RebootClusterMessage' })

export type RebootClusterMessage = typeof RebootClusterMessageSchema.infer

export const RejectDataShareMessageSchema = type({
  DataShareArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the datashare to reject.'),
  ),
}).configure({ ref: 'RejectDataShareMessage' })

export type RejectDataShareMessage = typeof RejectDataShareMessageSchema.infer

export const ResetClusterParameterGroupMessageSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster parameter group to be reset.'),
  ),
  'ResetAllParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, all parameters in the specified parameter group will be reset to their default values. </p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'Parameters?': type(ParametersListSchema).and(
    type('unknown').describe(
      '<p>An array of names of parameters to be reset. If <i>ResetAllParameters</i> option is not used, then at least one parameter name must be supplied. </p> <p>Constraints: A maximum of 20 parameters can be reset in a single request.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ResetClusterParameterGroupMessage' })

export type ResetClusterParameterGroupMessage = typeof ResetClusterParameterGroupMessageSchema.infer

export const RestoreFromClusterSnapshotMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The identifier of the cluster that will be created from restoring the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
    ),
  ),
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive. You must specify this parameter or <code>snapshotArn</code>, but not both.</p> <p>Example: <code>my-snapshot-id</code> </p>",
    ),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot associated with the message to restore from a cluster. You must specify this parameter or <code>snapshotIdentifier</code>, but not both.',
    ),
  ),
  'SnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The port number on which the cluster accepts connections.</p> <p>Default: The same port as the original cluster.</p> <p>Constraints: Must be between <code>1115</code> and <code>65535</code>.</p>',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon EC2 Availability Zone in which to restore the cluster.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Example: <code>us-east-2a</code> </p>',
    ),
  ),
  'AllowVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. </p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'ClusterSubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subnet group where you want to cluster restored.</p> <p>A snapshot of cluster in VPC can be restored only in VPC. Therefore, you must provide subnet group name where you want the cluster restored.</p>',
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If <code>true</code>, the cluster can be accessed from a public network. ',
    ),
  ),
  'OwnerAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
    ),
  ),
  'HsmClientCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
    ),
  ),
  'HsmConfigurationIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
    ),
  ),
  'ElasticIp?': type(StringSchema).and(
    type('unknown').describe(
      "The Elastic IP (EIP) address for the cluster. Don't specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on.",
    ),
  ),
  'ClusterParameterGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'ClusterSecurityGroups?': type(ClusterSecurityGroupNameListSchema).and(
    type('unknown').describe(
      '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p> <p>Cluster security groups only apply to clusters outside of VPCs.</p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p> <p>VPC security groups only apply to clusters in VPCs.</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: The value selected for the cluster from which the snapshot was taken. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide. </p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'AutomatedSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: The value selected for the cluster from which the snapshot was taken.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
    ),
  ),
  'ManualSnapshotRetentionPeriod?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key ID of the encryption key that encrypts data in the cluster restored from a shared snapshot. You can also provide the key ID when you restore from an unencrypted snapshot to an encrypted cluster in the same account. Additionally, you can specify a new KMS key ID when you restore from an encrypted snapshot in the same account in order to change it. In that case, the restored cluster is encrypted with the new KMS key ID.',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The node type that the restored cluster will be provisioned with.</p> <p>Default: The node type of the cluster from which the snapshot was taken. You can modify this if you are using any DS node type. In that case, you can choose to restore into another DS node type of the same size. For example, you can restore ds1.8xlarge into ds2.8xlarge, or ds1.xlarge into ds2.xlarge. If you have a DC instance type, you must restore into that same instance type and size. In other words, you can only restore a dc1.large instance type into another dc1.large instance type or dc2.large instance type. You can\'t restore dc1.8xlarge to dc2.8xlarge. First restore to a dc1.8xlarge cluster, then resize to a dc2.8large cluster. For more information about node types, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-about-clusters-and-nodes"> About Clusters and Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
    ),
  ),
  'EnhancedVpcRouting?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
    ),
  ),
  'AdditionalInfo?': type(StringSchema).and(type('unknown').describe('Reserved.')),
  'IamRoles?': type(IamRoleArnListSchema).and(
    type('unknown').describe(
      '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    ),
  ),
  'MaintenanceTrackName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the maintenance track for the restored cluster. When you take a snapshot, the snapshot inherits the <code>MaintenanceTrack</code> value from the cluster. The snapshot might be on a different track than the cluster that was the source for the snapshot. For example, suppose that you take a snapshot of a cluster that is on the current track and then change the cluster to be on the trailing track. In this case, the snapshot and the source cluster are on different tracks.',
    ),
  ),
  'SnapshotScheduleIdentifier?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the snapshot schedule.'),
  ),
  'NumberOfNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of nodes specified when provisioning the restored cluster.',
    ),
  ),
  'AvailabilityZoneRelocation?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is restored.',
    ),
  ),
  'AquaConfigurationStatus?': type(AquaConfigurationStatusSchema).and(
    type('unknown').describe(
      'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
    ),
  ),
  'DefaultIamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified while it was restored from a snapshot.',
    ),
  ),
  'ReservedNodeId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the target reserved node offering.'),
  ),
  'TargetReservedNodeOfferingId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the target reserved node offering.'),
  ),
  'Encrypted?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Enables support for restoring an unencrypted snapshot to a cluster encrypted with Key Management Service (KMS) and a customer managed key.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'RestoreFromClusterSnapshotMessage' })

export type RestoreFromClusterSnapshotMessage = typeof RestoreFromClusterSnapshotMessageSchema.infer

export const RestoreTableFromClusterSnapshotMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Redshift cluster to restore the table to.',
    ),
  ),
  SnapshotIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the snapshot to restore the table from. This snapshot must have been created from the Amazon Redshift cluster specified by the <code>ClusterIdentifier</code> parameter.',
    ),
  ),
  SourceDatabaseName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the source database that contains the table to restore from.',
    ),
  ),
  'SourceSchemaName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source schema that contains the table to restore from. If you do not specify a <code>SourceSchemaName</code> value, the default is <code>public</code>.',
    ),
  ),
  SourceTableName: type(StringSchema).and(
    type('unknown').describe('The name of the source table to restore from.'),
  ),
  'TargetDatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of the database to restore the table to.'),
  ),
  'TargetSchemaName?': type(StringSchema).and(
    type('unknown').describe('The name of the schema to restore the table to.'),
  ),
  NewTableName: type(StringSchema).and(
    type('unknown').describe('The name of the table to create as a result of the current request.'),
  ),
  'EnableCaseSensitiveIdentifier?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Indicates whether name identifiers for database, schema, and table are case sensitive. If <code>true</code>, the names are case sensitive. If <code>false</code> (default), the names are not case sensitive.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'RestoreTableFromClusterSnapshotMessage' })

export type RestoreTableFromClusterSnapshotMessage =
  typeof RestoreTableFromClusterSnapshotMessageSchema.infer

export const RevokeClusterSecurityGroupIngressMessageSchema = type({
  ClusterSecurityGroupName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the security Group from which to revoke the ingress rule.',
    ),
  ),
  'CIDRIP?': type(StringSchema).and(
    type('unknown').describe(
      'The IP range for which to revoke access. This range must be a valid Classless Inter-Domain Routing (CIDR) block of IP addresses. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code> and <code>EC2SecurityGroupOwnerId</code> cannot be provided. ',
    ),
  ),
  'EC2SecurityGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the EC2 Security Group whose access is to be revoked. If <code>EC2SecurityGroupName</code> is specified, <code>EC2SecurityGroupOwnerId</code> must also be provided and <code>CIDRIP</code> cannot be provided. ',
    ),
  ),
  'EC2SecurityGroupOwnerId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account number of the owner of the security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID is not an acceptable value. If <code>EC2SecurityGroupOwnerId</code> is specified, <code>EC2SecurityGroupName</code> must also be provided. and <code>CIDRIP</code> cannot be provided. </p> <p>Example: <code>111122223333</code> </p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'RevokeClusterSecurityGroupIngressMessage' })

export type RevokeClusterSecurityGroupIngressMessage =
  typeof RevokeClusterSecurityGroupIngressMessageSchema.infer

export const RevokeEndpointAccessMessageSchema = type({
  'ClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe('The cluster to revoke access from.'),
  ),
  'Account?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID whose access is to be revoked.'),
  ),
  'VpcIds?': type(VpcIdentifierListSchema).and(
    type('unknown').describe(
      'The virtual private cloud (VPC) identifiers for which access is to be revoked.',
    ),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.',
    ),
  ),
}).configure({ ref: 'RevokeEndpointAccessMessage' })

export type RevokeEndpointAccessMessage = typeof RevokeEndpointAccessMessageSchema.infer

export const RevokeSnapshotAccessMessageSchema = type({
  'SnapshotIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the snapshot that the account can no longer access.',
    ),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot associated with the message to revoke access.',
    ),
  ),
  'SnapshotClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
    ),
  ),
  AccountWithRestoreAccess: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the Amazon Web Services account that can no longer restore the specified snapshot.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'RevokeSnapshotAccessMessage' })

export type RevokeSnapshotAccessMessage = typeof RevokeSnapshotAccessMessageSchema.infer

export const RotateEncryptionKeyMessageSchema = type({
  ClusterIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cluster that you want to rotate the encryption keys for.</p> <p>Constraints: Must be the name of valid cluster that has encryption enabled.</p>',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'RotateEncryptionKeyMessage' })

export type RotateEncryptionKeyMessage = typeof RotateEncryptionKeyMessageSchema.infer

export const UpdatePartnerStatusInputMessageSchema = type({
  AccountId: type(PartnerIntegrationAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the cluster.'),
  ),
  ClusterIdentifier: type(PartnerIntegrationClusterIdentifierSchema).and(
    type('unknown').describe(
      'The cluster identifier of the cluster whose partner integration status is being updated.',
    ),
  ),
  DatabaseName: type(PartnerIntegrationDatabaseNameSchema).and(
    type('unknown').describe(
      'The name of the database whose partner integration status is being updated.',
    ),
  ),
  PartnerName: type(PartnerIntegrationPartnerNameSchema).and(
    type('unknown').describe('The name of the partner whose integration status is being updated.'),
  ),
  Status: type(PartnerIntegrationStatusSchema).and(
    type('unknown').describe('The value of the updated status.'),
  ),
  'StatusMessage?': type(PartnerIntegrationStatusMessageSchema).and(
    type('unknown').describe('The status message provided by the partner.'),
  ),
}).configure({ ref: 'UpdatePartnerStatusInputMessage' })

export type UpdatePartnerStatusInputMessage = typeof UpdatePartnerStatusInputMessageSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
