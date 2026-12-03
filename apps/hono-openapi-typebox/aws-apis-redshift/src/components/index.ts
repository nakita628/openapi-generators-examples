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

export const StringSchema = Type.String({ ref: 'String', maxLength: 2147483647 })

export type String = Static<typeof StringSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const RecurringChargeSchema = Type.Object(
  {
    RecurringChargeAmount: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The amount charged per the period of time specified by the recurring charge frequency.',
        }),
      ]),
    ),
    RecurringChargeFrequency: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The frequency at which the recurring charge amount is applied.' }),
      ]),
    ),
  },
  { ref: 'RecurringCharge', description: 'Describes a recurring charge.' },
)

export type RecurringCharge = Static<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = Type.Array(
  Type.Intersect([RecurringChargeSchema, Type.Any()]),
  { ref: 'RecurringChargeList' },
)

export type RecurringChargeList = Static<typeof RecurringChargeListSchema>

export const ReservedNodeOfferingTypeSchema = Type.Union(
  [Type.Literal('Regular'), Type.Literal('Upgradable')],
  { ref: 'ReservedNodeOfferingType' },
)

export type ReservedNodeOfferingType = Static<typeof ReservedNodeOfferingTypeSchema>

export const ReservedNodeSchema = Type.Object(
  {
    ReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the reservation.' }),
      ]),
    ),
    ReservedNodeOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the reserved node offering.' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type of the reserved node.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time the reservation started. You purchase a reserved node offering for a duration. This is the start time of that duration.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration of the node reservation in seconds.' }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The fixed cost Amazon Redshift charges you for this reserved node.',
        }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The hourly rate Amazon Redshift charges you for this reserved node.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The currency code for the reserved cluster.' }),
      ]),
    ),
    NodeCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of reserved compute nodes.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The state of the reserved compute node.</p> <p>Possible Values:</p> <ul> <li> <p>pending-payment-This reserved node has recently been purchased, and the sale has been approved, but payment has not yet been confirmed.</p> </li> <li> <p>active-This reserved node is owned by the caller and is available for use.</p> </li> <li> <p>payment-failed-Payment failed for the purchase attempt.</p> </li> <li> <p>retired-The reserved node is no longer available. </p> </li> <li> <p>exchanging-The owner is exchanging the reserved node for another reserved node.</p> </li> </ul>',
        }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
        }),
      ]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({ description: 'The recurring charges for the reserved node.' }),
      ]),
    ),
    ReservedNodeOfferingType: Type.Optional(
      Type.Intersect([ReservedNodeOfferingTypeSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  {
    ref: 'ReservedNode',
    description:
      'Describes a reserved node. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. ',
  },
)

export type ReservedNode = Static<typeof ReservedNodeSchema>

export const AcceptReservedNodeExchangeOutputMessageSchema = Type.Object(
  {
    ExchangedReservedNode: Type.Optional(
      Type.Intersect([ReservedNodeSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'AcceptReservedNodeExchangeOutputMessage' },
)

export type AcceptReservedNodeExchangeOutputMessage = Static<
  typeof AcceptReservedNodeExchangeOutputMessageSchema
>

export const ReservedNodeNotFoundFaultSchema = Type.Any({ ref: 'ReservedNodeNotFoundFault' })

export type ReservedNodeNotFoundFault = Static<typeof ReservedNodeNotFoundFaultSchema>

export const InvalidReservedNodeStateFaultSchema = Type.Any({
  ref: 'InvalidReservedNodeStateFault',
})

export type InvalidReservedNodeStateFault = Static<typeof InvalidReservedNodeStateFaultSchema>

export const ReservedNodeAlreadyMigratedFaultSchema = Type.Any({
  ref: 'ReservedNodeAlreadyMigratedFault',
})

export type ReservedNodeAlreadyMigratedFault = Static<typeof ReservedNodeAlreadyMigratedFaultSchema>

export const ReservedNodeOfferingNotFoundFaultSchema = Type.Any({
  ref: 'ReservedNodeOfferingNotFoundFault',
})

export type ReservedNodeOfferingNotFoundFault = Static<
  typeof ReservedNodeOfferingNotFoundFaultSchema
>

export const UnsupportedOperationFaultSchema = Type.Any({ ref: 'UnsupportedOperationFault' })

export type UnsupportedOperationFault = Static<typeof UnsupportedOperationFaultSchema>

export const DependentServiceUnavailableFaultSchema = Type.Any({
  ref: 'DependentServiceUnavailableFault',
})

export type DependentServiceUnavailableFault = Static<typeof DependentServiceUnavailableFaultSchema>

export const ReservedNodeAlreadyExistsFaultSchema = Type.Any({
  ref: 'ReservedNodeAlreadyExistsFault',
})

export type ReservedNodeAlreadyExistsFault = Static<typeof ReservedNodeAlreadyExistsFaultSchema>

export const PartnerIntegrationDatabaseNameSchema = Type.String({
  ref: 'PartnerIntegrationDatabaseName',
  pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$',
  maxLength: 127,
})

export type PartnerIntegrationDatabaseName = Static<typeof PartnerIntegrationDatabaseNameSchema>

export const PartnerIntegrationPartnerNameSchema = Type.String({
  ref: 'PartnerIntegrationPartnerName',
  pattern: '^[a-zA-Z0-9\\-_]+$',
  maxLength: 255,
})

export type PartnerIntegrationPartnerName = Static<typeof PartnerIntegrationPartnerNameSchema>

export const PartnerIntegrationOutputMessageSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationDatabaseNameSchema,
        Type.Any({ description: 'The name of the database that receives data from the partner.' }),
      ]),
    ),
    PartnerName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationPartnerNameSchema,
        Type.Any({ description: 'The name of the partner that is authorized to send data.' }),
      ]),
    ),
  },
  { ref: 'PartnerIntegrationOutputMessage' },
)

export type PartnerIntegrationOutputMessage = Static<typeof PartnerIntegrationOutputMessageSchema>

export const PartnerNotFoundFaultSchema = Type.Any({ ref: 'PartnerNotFoundFault' })

export type PartnerNotFoundFault = Static<typeof PartnerNotFoundFaultSchema>

export const ClusterNotFoundFaultSchema = Type.Any({ ref: 'ClusterNotFoundFault' })

export type ClusterNotFoundFault = Static<typeof ClusterNotFoundFaultSchema>

export const UnauthorizedPartnerIntegrationFaultSchema = Type.Any({
  ref: 'UnauthorizedPartnerIntegrationFault',
})

export type UnauthorizedPartnerIntegrationFault = Static<
  typeof UnauthorizedPartnerIntegrationFaultSchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DataShareStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('PENDING_AUTHORIZATION'),
    Type.Literal('AUTHORIZED'),
    Type.Literal('DEAUTHORIZED'),
    Type.Literal('REJECTED'),
    Type.Literal('AVAILABLE'),
  ],
  { ref: 'DataShareStatus' },
)

export type DataShareStatus = Static<typeof DataShareStatusSchema>

export const DataShareAssociationSchema = Type.Object(
  {
    ConsumerIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the consumer accounts that have an association with a producer datashare.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataShareStatusSchema,
        Type.Any({ description: 'The status of the datashare that is associated.' }),
      ]),
    ),
    ConsumerRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region of the consumer accounts that have an association with a producer datashare.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The creation date of the datashare that is associated.' }),
      ]),
    ),
    StatusChangeDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The status change data of the datashare that is associated.' }),
      ]),
    ),
  },
  {
    ref: 'DataShareAssociation',
    description: 'The association of a datashare from a producer account with a data consumer. ',
  },
)

export type DataShareAssociation = Static<typeof DataShareAssociationSchema>

export const DataShareAssociationListSchema = Type.Array(DataShareAssociationSchema, {
  ref: 'DataShareAssociationList',
})

export type DataShareAssociationList = Static<typeof DataShareAssociationListSchema>

export const DataShareSchema = Type.Object(
  {
    DataShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) that references the datashare that is owned by a specific namespace of the producer cluster. A datashare ARN is in the <code>arn:aws:redshift:{region}:{account-id}:{datashare}:{namespace-guid}/{datashare-name}</code> format.',
        }),
      ]),
    ),
    ProducerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the producer.' }),
      ]),
    ),
    AllowPubliclyAccessibleConsumers: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that specifies whether the datashare can be shared to a publicly accessible cluster.',
        }),
      ]),
    ),
    DataShareAssociations: Type.Optional(
      Type.Intersect([
        DataShareAssociationListSchema,
        Type.Any({
          description:
            'A value that specifies when the datashare has an association between producer and data consumers.',
        }),
      ]),
    ),
    ManagedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of a datashare to show its managing entity.' }),
      ]),
    ),
  },
  { ref: 'DataShare' },
)

export type DataShare = Static<typeof DataShareSchema>

export const InvalidDataShareFaultSchema = Type.Any({ ref: 'InvalidDataShareFault' })

export type InvalidDataShareFault = Static<typeof InvalidDataShareFaultSchema>

export const InvalidNamespaceFaultSchema = Type.Any({ ref: 'InvalidNamespaceFault' })

export type InvalidNamespaceFault = Static<typeof InvalidNamespaceFaultSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key, or name, for the resource tag.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value for the resource tag.' })]),
    ),
  },
  { ref: 'Tag', description: 'A tag consisting of a name/value pair for a resource.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const EC2SecurityGroupSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the EC2 security group.' }),
      ]),
    ),
    EC2SecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the EC2 Security Group.' }),
      ]),
    ),
    EC2SecurityGroupOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the EC2 security group.' }),
      ]),
    ),
  },
  { ref: 'EC2SecurityGroup', description: 'Describes an Amazon EC2 security group.' },
)

export type EC2SecurityGroup = Static<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = Type.Array(
  Type.Intersect([EC2SecurityGroupSchema, Type.Any()]),
  { ref: 'EC2SecurityGroupList' },
)

export type EC2SecurityGroupList = Static<typeof EC2SecurityGroupListSchema>

export const IPRangeSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the IP range, for example, "authorized".' }),
      ]),
    ),
    CIDRIP: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP range in Classless Inter-Domain Routing (CIDR) notation.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the IP range.' }),
      ]),
    ),
  },
  { ref: 'IPRange', description: 'Describes an IP range used in a security group.' },
)

export type IPRange = Static<typeof IPRangeSchema>

export const IPRangeListSchema = Type.Array(Type.Intersect([IPRangeSchema, Type.Any()]), {
  ref: 'IPRangeList',
})

export type IPRangeList = Static<typeof IPRangeListSchema>

export const ClusterSecurityGroupSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster security group to which the operation was applied.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the security group.' }),
      ]),
    ),
    EC2SecurityGroups: Type.Optional(
      Type.Intersect([
        EC2SecurityGroupListSchema,
        Type.Any({
          description:
            'A list of EC2 security groups that are permitted to access clusters associated with this cluster security group.',
        }),
      ]),
    ),
    IPRanges: Type.Optional(
      Type.Intersect([
        IPRangeListSchema,
        Type.Any({
          description:
            'A list of IP ranges (CIDR blocks) that are permitted to access clusters associated with this cluster security group.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster security group.' }),
      ]),
    ),
  },
  { ref: 'ClusterSecurityGroup', description: 'Describes a security group.' },
)

export type ClusterSecurityGroup = Static<typeof ClusterSecurityGroupSchema>

export const AuthorizeClusterSecurityGroupIngressResultSchema = Type.Object(
  { ClusterSecurityGroup: Type.Optional(ClusterSecurityGroupSchema) },
  { ref: 'AuthorizeClusterSecurityGroupIngressResult' },
)

export type AuthorizeClusterSecurityGroupIngressResult = Static<
  typeof AuthorizeClusterSecurityGroupIngressResultSchema
>

export const ClusterSecurityGroupNotFoundFaultSchema = Type.Any({
  ref: 'ClusterSecurityGroupNotFoundFault',
})

export type ClusterSecurityGroupNotFoundFault = Static<
  typeof ClusterSecurityGroupNotFoundFaultSchema
>

export const InvalidClusterSecurityGroupStateFaultSchema = Type.Any({
  ref: 'InvalidClusterSecurityGroupStateFault',
})

export type InvalidClusterSecurityGroupStateFault = Static<
  typeof InvalidClusterSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = Type.Any({
  ref: 'AuthorizationAlreadyExistsFault',
})

export type AuthorizationAlreadyExistsFault = Static<typeof AuthorizationAlreadyExistsFaultSchema>

export const AuthorizationQuotaExceededFaultSchema = Type.Any({
  ref: 'AuthorizationQuotaExceededFault',
})

export type AuthorizationQuotaExceededFault = Static<typeof AuthorizationQuotaExceededFaultSchema>

export const AuthorizationStatusSchema = Type.Union(
  [Type.Literal('Authorized'), Type.Literal('Revoking')],
  { ref: 'AuthorizationStatus' },
)

export type AuthorizationStatus = Static<typeof AuthorizationStatusSchema>

export const VpcIdentifierListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'VpcIdentifierList',
})

export type VpcIdentifierList = Static<typeof VpcIdentifierListSchema>

export const EndpointAuthorizationSchema = Type.Object(
  {
    Grantor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the cluster owner.' }),
      ]),
    ),
    Grantee: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID of the grantee of the cluster.',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The cluster identifier.' })]),
    ),
    AuthorizeTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time (UTC) when the authorization was created.' }),
      ]),
    ),
    ClusterStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the cluster.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AuthorizationStatusSchema,
        Type.Any({ description: 'The status of the authorization action.' }),
      ]),
    ),
    AllowedAllVPCs: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether all VPCs in the grantee account are allowed access to the cluster.',
        }),
      ]),
    ),
    AllowedVPCs: Type.Optional(
      Type.Intersect([
        VpcIdentifierListSchema,
        Type.Any({ description: 'The VPCs allowed access to the cluster.' }),
      ]),
    ),
    EndpointCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of Redshift-managed VPC endpoints created for the authorization.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointAuthorization',
    description:
      'Describes an endpoint authorization for authorizing Redshift-managed VPC endpoint access to a cluster across Amazon Web Services accounts.',
  },
)

export type EndpointAuthorization = Static<typeof EndpointAuthorizationSchema>

export const EndpointAuthorizationsPerClusterLimitExceededFaultSchema = Type.Any({
  ref: 'EndpointAuthorizationsPerClusterLimitExceededFault',
})

export type EndpointAuthorizationsPerClusterLimitExceededFault = Static<
  typeof EndpointAuthorizationsPerClusterLimitExceededFaultSchema
>

export const EndpointAuthorizationAlreadyExistsFaultSchema = Type.Any({
  ref: 'EndpointAuthorizationAlreadyExistsFault',
})

export type EndpointAuthorizationAlreadyExistsFault = Static<
  typeof EndpointAuthorizationAlreadyExistsFaultSchema
>

export const InvalidAuthorizationStateFaultSchema = Type.Any({
  ref: 'InvalidAuthorizationStateFault',
})

export type InvalidAuthorizationStateFault = Static<typeof InvalidAuthorizationStateFaultSchema>

export const InvalidClusterStateFaultSchema = Type.Any({ ref: 'InvalidClusterStateFault' })

export type InvalidClusterStateFault = Static<typeof InvalidClusterStateFaultSchema>

export const AccountWithRestoreAccessSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of an Amazon Web Services account authorized to restore a snapshot.',
        }),
      ]),
    ),
    AccountAlias: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of an Amazon Web Services support account authorized to restore a snapshot. For Amazon Web Services Support, the identifier is <code>amazon-redshift-support</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountWithRestoreAccess',
    description: 'Describes an Amazon Web Services account authorized to restore a snapshot.',
  },
)

export type AccountWithRestoreAccess = Static<typeof AccountWithRestoreAccessSchema>

export const AccountsWithRestoreAccessListSchema = Type.Array(
  Type.Intersect([AccountWithRestoreAccessSchema, Type.Any()]),
  { ref: 'AccountsWithRestoreAccessList' },
)

export type AccountsWithRestoreAccessList = Static<typeof AccountsWithRestoreAccessListSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const RestorableNodeTypeListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'RestorableNodeTypeList',
})

export type RestorableNodeTypeList = Static<typeof RestorableNodeTypeListSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const SnapshotSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The snapshot identifier that is provided in the request.' }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the cluster for which the snapshot was taken.',
        }),
      ]),
    ),
    SnapshotCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time (in UTC format) when Amazon Redshift began the snapshot. A snapshot contains a copy of the cluster data as of this exact time.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The snapshot status. The value of the status depends on the API operation used: </p> <ul> <li> <p> <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> returns status as "creating". </p> </li> <li> <p> <a>DescribeClusterSnapshots</a> returns status as "creating", "available", "final snapshot", or "failed".</p> </li> <li> <p> <a>DeleteClusterSnapshot</a> returns status as "deleted".</p> </li> </ul>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port that the cluster is listening on.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone in which the cluster was created.' }),
      ]),
    ),
    ClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time (UTC) when the cluster was originally created.' }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The admin user name for the cluster.' }),
      ]),
    ),
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version ID of the Amazon Redshift engine that is running on the cluster.',
        }),
      ]),
    ),
    EngineFullVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cluster version of the cluster used to create the snapshot. For example, 1.0.15503. ',
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The snapshot type. Snapshots created using <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> are of type "manual". ',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type of the nodes in the cluster.' }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of nodes in the cluster.' }),
      ]),
    ),
    DBName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the database that was created when the cluster was created.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The VPC identifier of the cluster if the snapshot is from a cluster in a VPC. Otherwise, this field is not in the output.',
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'If <code>true</code>, the data in the snapshot is encrypted at rest.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key ID of the encryption key that was used to encrypt data in the cluster from which the snapshot was taken.',
        }),
      ]),
    ),
    EncryptedWithHSM: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean that indicates whether the snapshot data is encrypted using the HSM keys of the source cluster. <code>true</code> indicates that the data is encrypted using HSM keys.',
        }),
      ]),
    ),
    AccountsWithRestoreAccess: Type.Optional(
      Type.Intersect([
        AccountsWithRestoreAccessListSchema,
        Type.Any({
          description:
            'A list of the Amazon Web Services accounts authorized to restore the snapshot. Returns <code>null</code> if no accounts are authorized. Visible only to the snapshot owner. ',
        }),
      ]),
    ),
    OwnerAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For manual snapshots, the Amazon Web Services account used to create or copy the snapshot. For automatic snapshots, the owner of the cluster. The owner can perform all snapshot actions, such as sharing a manual snapshot.',
        }),
      ]),
    ),
    TotalBackupSizeInMegaBytes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The size of the complete set of backup data that would be used to restore the cluster.',
        }),
      ]),
    ),
    ActualIncrementalBackupSizeInMegaBytes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The size of the incremental backup.' }),
      ]),
    ),
    BackupProgressInMegaBytes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The number of megabytes that have been transferred to the snapshot backup.',
        }),
      ]),
    ),
    CurrentBackupRateInMegaBytesPerSecond: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The number of megabytes per second being transferred to the snapshot backup. Returns <code>0</code> for a completed backup. ',
        }),
      ]),
    ),
    EstimatedSecondsToCompletion: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimate of the time remaining before the snapshot backup will complete. Returns <code>0</code> for a completed backup. ',
        }),
      ]),
    ),
    ElapsedTimeInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time an in-progress snapshot backup has been running, or the amount of time it took a completed backup to finish.',
        }),
      ]),
    ),
    SourceRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source region from which the snapshot was copied.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster snapshot.' }),
      ]),
    ),
    RestorableNodeTypes: Type.Optional(
      Type.Intersect([
        RestorableNodeTypeListSchema,
        Type.Any({
          description: 'The list of node types that this cluster snapshot is able to restore into.',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the maintenance track for the snapshot.' }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        }),
      ]),
    ),
    ManualSnapshotRemainingDays: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of days until a manual snapshot will pass its retention period.',
        }),
      ]),
    ),
    SnapshotRetentionStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'A timestamp representing the start of the retention period for the snapshot.',
        }),
      ]),
    ),
  },
  { ref: 'Snapshot', description: 'Describes a snapshot.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const AuthorizeSnapshotAccessResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'AuthorizeSnapshotAccessResult' },
)

export type AuthorizeSnapshotAccessResult = Static<typeof AuthorizeSnapshotAccessResultSchema>

export const ClusterSnapshotNotFoundFaultSchema = Type.Any({ ref: 'ClusterSnapshotNotFoundFault' })

export type ClusterSnapshotNotFoundFault = Static<typeof ClusterSnapshotNotFoundFaultSchema>

export const DependentServiceRequestThrottlingFaultSchema = Type.Any({
  ref: 'DependentServiceRequestThrottlingFault',
})

export type DependentServiceRequestThrottlingFault = Static<
  typeof DependentServiceRequestThrottlingFaultSchema
>

export const InvalidClusterSnapshotStateFaultSchema = Type.Any({
  ref: 'InvalidClusterSnapshotStateFault',
})

export type InvalidClusterSnapshotStateFault = Static<typeof InvalidClusterSnapshotStateFaultSchema>

export const LimitExceededFaultSchema = Type.Any({ ref: 'LimitExceededFault' })

export type LimitExceededFault = Static<typeof LimitExceededFaultSchema>

export const SnapshotIdentifierListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SnapshotIdentifierList',
})

export type SnapshotIdentifierList = Static<typeof SnapshotIdentifierListSchema>

export const SnapshotErrorMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the snapshot returning the error.' }),
      ]),
    ),
    SnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the cluster.' }),
      ]),
    ),
    FailureCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The failure code for the error.' })]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The text message describing the error.' }),
      ]),
    ),
  },
  { ref: 'SnapshotErrorMessage', description: 'Describes the errors returned by a snapshot.' },
)

export type SnapshotErrorMessage = Static<typeof SnapshotErrorMessageSchema>

export const BatchSnapshotOperationErrorListSchema = Type.Array(
  Type.Intersect([SnapshotErrorMessageSchema, Type.Any()]),
  { ref: 'BatchSnapshotOperationErrorList' },
)

export type BatchSnapshotOperationErrorList = Static<typeof BatchSnapshotOperationErrorListSchema>

export const BatchDeleteClusterSnapshotsResultSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        SnapshotIdentifierListSchema,
        Type.Any({ description: 'A list of the snapshot identifiers that were deleted. ' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchSnapshotOperationErrorListSchema,
        Type.Any({ description: 'A list of any errors returned.' }),
      ]),
    ),
  },
  { ref: 'BatchDeleteClusterSnapshotsResult' },
)

export type BatchDeleteClusterSnapshotsResult = Static<
  typeof BatchDeleteClusterSnapshotsResultSchema
>

export const DeleteClusterSnapshotMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the manual snapshot to be deleted.</p> <p>Constraints: Must be the name of an existing snapshot that is in the <code>available</code>, <code>failed</code>, or <code>cancelled</code> state.</p>',
      }),
    ]),
    SnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints: Must be the name of valid cluster.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteClusterSnapshotMessage', description: '<p/>' },
)

export type DeleteClusterSnapshotMessage = Static<typeof DeleteClusterSnapshotMessageSchema>

export const BatchDeleteRequestSizeExceededFaultSchema = Type.Any({
  ref: 'BatchDeleteRequestSizeExceededFault',
})

export type BatchDeleteRequestSizeExceededFault = Static<
  typeof BatchDeleteRequestSizeExceededFaultSchema
>

export const BatchSnapshotOperationErrorsSchema = Type.Array(
  Type.Intersect([SnapshotErrorMessageSchema, Type.Any()]),
  { ref: 'BatchSnapshotOperationErrors' },
)

export type BatchSnapshotOperationErrors = Static<typeof BatchSnapshotOperationErrorsSchema>

export const BatchModifyClusterSnapshotsOutputMessageSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        SnapshotIdentifierListSchema,
        Type.Any({ description: 'A list of the snapshots that were modified.' }),
      ]),
    ),
    Errors: Type.Optional(
      Type.Intersect([
        BatchSnapshotOperationErrorsSchema,
        Type.Any({ description: 'A list of any errors returned.' }),
      ]),
    ),
  },
  { ref: 'BatchModifyClusterSnapshotsOutputMessage' },
)

export type BatchModifyClusterSnapshotsOutputMessage = Static<
  typeof BatchModifyClusterSnapshotsOutputMessageSchema
>

export const InvalidRetentionPeriodFaultSchema = Type.Any({ ref: 'InvalidRetentionPeriodFault' })

export type InvalidRetentionPeriodFault = Static<typeof InvalidRetentionPeriodFaultSchema>

export const BatchModifyClusterSnapshotsLimitExceededFaultSchema = Type.Any({
  ref: 'BatchModifyClusterSnapshotsLimitExceededFault',
})

export type BatchModifyClusterSnapshotsLimitExceededFault = Static<
  typeof BatchModifyClusterSnapshotsLimitExceededFaultSchema
>

export const ImportTablesCompletedSchema = Type.Array(StringSchema, {
  ref: 'ImportTablesCompleted',
})

export type ImportTablesCompleted = Static<typeof ImportTablesCompletedSchema>

export const ImportTablesInProgressSchema = Type.Array(StringSchema, {
  ref: 'ImportTablesInProgress',
})

export type ImportTablesInProgress = Static<typeof ImportTablesInProgressSchema>

export const ImportTablesNotStartedSchema = Type.Array(StringSchema, {
  ref: 'ImportTablesNotStarted',
})

export type ImportTablesNotStarted = Static<typeof ImportTablesNotStartedSchema>

export const DoubleOptionalSchema = Type.Number({ ref: 'DoubleOptional' })

export type DoubleOptional = Static<typeof DoubleOptionalSchema>

export const LongOptionalSchema = Type.Integer({ ref: 'LongOptional' })

export type LongOptional = Static<typeof LongOptionalSchema>

export const ResizeProgressMessageSchema = Type.Object(
  {
    TargetNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The node type that the cluster will have after the resize operation is complete.',
        }),
      ]),
    ),
    TargetNumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The number of nodes that the cluster will have after the resize operation is complete.',
        }),
      ]),
    ),
    TargetClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The cluster type after the resize operation is complete.</p> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the resize operation.</p> <p>Valid Values: <code>NONE</code> | <code>IN_PROGRESS</code> | <code>FAILED</code> | <code>SUCCEEDED</code> | <code>CANCELLING</code> </p>',
        }),
      ]),
    ),
    ImportTablesCompleted: Type.Optional(
      Type.Intersect([
        ImportTablesCompletedSchema,
        Type.Any({
          description:
            '<p>The names of tables that have been completely imported .</p> <p>Valid Values: List of table names.</p>',
        }),
      ]),
    ),
    ImportTablesInProgress: Type.Optional(
      Type.Intersect([
        ImportTablesInProgressSchema,
        Type.Any({
          description:
            '<p>The names of tables that are being currently imported.</p> <p>Valid Values: List of table names.</p>',
        }),
      ]),
    ),
    ImportTablesNotStarted: Type.Optional(
      Type.Intersect([
        ImportTablesNotStartedSchema,
        Type.Any({
          description:
            '<p>The names of tables that have not been yet imported.</p> <p>Valid Values: List of table names</p>',
        }),
      ]),
    ),
    AvgResizeRateInMegaBytesPerSecond: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The average rate of the resize operation over the last few minutes, measured in megabytes per second. After the resize operation completes, this value shows the average rate of the entire resize operation.',
        }),
      ]),
    ),
    TotalResizeDataInMegaBytes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The estimated total amount of data, in megabytes, on the cluster before the resize operation began.',
        }),
      ]),
    ),
    ProgressInMegaBytes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'While the resize operation is in progress, this value shows the current amount of data, in megabytes, that has been processed so far. When the resize operation is complete, this value shows the total amount of data, in megabytes, on the cluster, which may be more or less than TotalResizeDataInMegaBytes (the estimated total amount of data before resize).',
        }),
      ]),
    ),
    ElapsedTimeInSeconds: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The amount of seconds that have elapsed since the resize operation began. After the resize operation completes, this value shows the total actual time, in seconds, for the resize operation.',
        }),
      ]),
    ),
    EstimatedTimeToCompletionInSeconds: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The estimated time remaining, in seconds, until the resize operation is complete. This value is calculated based on the average resize rate and the estimated amount of data remaining to be processed. Once the resize operation is complete, this value will be 0.',
        }),
      ]),
    ),
    ResizeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An enum with possible values of <code>ClassicResize</code> and <code>ElasticResize</code>. These values describe the type of resize operation being performed. ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'An optional string to provide additional details about the resize action.',
        }),
      ]),
    ),
    TargetEncryptionType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of encryption for the cluster after the resize is complete.</p> <p>Possible values are <code>KMS</code> and <code>None</code>. </p>',
        }),
      ]),
    ),
    DataTransferProgressPercent: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description: 'The percent of data transferred from source cluster to target cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResizeProgressMessage',
    description: 'Describes the result of a cluster resize operation.',
  },
)

export type ResizeProgressMessage = Static<typeof ResizeProgressMessageSchema>

export const ResizeNotFoundFaultSchema = Type.Any({ ref: 'ResizeNotFoundFault' })

export type ResizeNotFoundFault = Static<typeof ResizeNotFoundFaultSchema>

export const CopyClusterSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'CopyClusterSnapshotResult' },
)

export type CopyClusterSnapshotResult = Static<typeof CopyClusterSnapshotResultSchema>

export const ClusterSnapshotAlreadyExistsFaultSchema = Type.Any({
  ref: 'ClusterSnapshotAlreadyExistsFault',
})

export type ClusterSnapshotAlreadyExistsFault = Static<
  typeof ClusterSnapshotAlreadyExistsFaultSchema
>

export const ClusterSnapshotQuotaExceededFaultSchema = Type.Any({
  ref: 'ClusterSnapshotQuotaExceededFault',
})

export type ClusterSnapshotQuotaExceededFault = Static<
  typeof ClusterSnapshotQuotaExceededFaultSchema
>

export const AuthenticationProfileNameStringSchema = Type.String({
  ref: 'AuthenticationProfileNameString',
  pattern: '^[a-zA-Z0-9\\-]+$',
  maxLength: 63,
})

export type AuthenticationProfileNameString = Static<typeof AuthenticationProfileNameStringSchema>

export const CreateAuthenticationProfileResultSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Optional(
      Type.Intersect([
        AuthenticationProfileNameStringSchema,
        Type.Any({ description: 'The name of the authentication profile that was created.' }),
      ]),
    ),
    AuthenticationProfileContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The content of the authentication profile in JSON format.' }),
      ]),
    ),
  },
  { ref: 'CreateAuthenticationProfileResult' },
)

export type CreateAuthenticationProfileResult = Static<
  typeof CreateAuthenticationProfileResultSchema
>

export const AuthenticationProfileAlreadyExistsFaultSchema = Type.Any({
  ref: 'AuthenticationProfileAlreadyExistsFault',
})

export type AuthenticationProfileAlreadyExistsFault = Static<
  typeof AuthenticationProfileAlreadyExistsFaultSchema
>

export const AuthenticationProfileQuotaExceededFaultSchema = Type.Any({
  ref: 'AuthenticationProfileQuotaExceededFault',
})

export type AuthenticationProfileQuotaExceededFault = Static<
  typeof AuthenticationProfileQuotaExceededFaultSchema
>

export const InvalidAuthenticationProfileRequestFaultSchema = Type.Any({
  ref: 'InvalidAuthenticationProfileRequestFault',
})

export type InvalidAuthenticationProfileRequestFault = Static<
  typeof InvalidAuthenticationProfileRequestFaultSchema
>

export const NetworkInterfaceSchema = Type.Object(
  {
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network interface identifier. ' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The subnet identifier. ' })]),
    ),
    PrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IPv4 address of the network interface within the subnet. ' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Availability Zone. ' })]),
    ),
  },
  { ref: 'NetworkInterface', description: 'Describes a network interface. ' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfaceListSchema = Type.Array(
  Type.Intersect([NetworkInterfaceSchema, Type.Any()]),
  { ref: 'NetworkInterfaceList' },
)

export type NetworkInterfaceList = Static<typeof NetworkInterfaceListSchema>

export const VpcEndpointSchema = Type.Object(
  {
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The connection endpoint ID for connecting an Amazon Redshift cluster through the proxy.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The VPC identifier that the endpoint is associated. ' }),
      ]),
    ),
    NetworkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfaceListSchema,
        Type.Any({
          description:
            'One or more network interfaces of the endpoint. Also known as an interface endpoint. ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcEndpoint',
    description:
      'The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.',
  },
)

export type VpcEndpoint = Static<typeof VpcEndpointSchema>

export const VpcEndpointsListSchema = Type.Array(Type.Intersect([VpcEndpointSchema, Type.Any()]), {
  ref: 'VpcEndpointsList',
})

export type VpcEndpointsList = Static<typeof VpcEndpointsListSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the Cluster.' })]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port that the database engine is listening on.' }),
      ]),
    ),
    VpcEndpoints: Type.Optional(
      Type.Intersect([
        VpcEndpointsListSchema,
        Type.Any({ description: 'Describes a connection endpoint.' }),
      ]),
    ),
  },
  { ref: 'Endpoint', description: 'Describes a connection endpoint.' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const ClusterSecurityGroupMembershipSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cluster security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the cluster security group.' }),
      ]),
    ),
  },
  { ref: 'ClusterSecurityGroupMembership', description: 'Describes a cluster security group.' },
)

export type ClusterSecurityGroupMembership = Static<typeof ClusterSecurityGroupMembershipSchema>

export const ClusterSecurityGroupMembershipListSchema = Type.Array(
  Type.Intersect([ClusterSecurityGroupMembershipSchema, Type.Any()]),
  { ref: 'ClusterSecurityGroupMembershipList' },
)

export type ClusterSecurityGroupMembershipList = Static<
  typeof ClusterSecurityGroupMembershipListSchema
>

export const VpcSecurityGroupMembershipSchema = Type.Object(
  {
    VpcSecurityGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the VPC security group.' }),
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
    description: 'Describes the members of a VPC security group.',
  },
)

export type VpcSecurityGroupMembership = Static<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = Type.Array(
  Type.Intersect([VpcSecurityGroupMembershipSchema, Type.Any()]),
  { ref: 'VpcSecurityGroupMembershipList' },
)

export type VpcSecurityGroupMembershipList = Static<typeof VpcSecurityGroupMembershipListSchema>

export const ClusterParameterStatusSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterApplyStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the parameter that indicates whether the parameter is in sync with the database, waiting for a cluster reboot, or encountered an error when being applied.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The parameter value is in sync with the database.</p> </li> <li> <p> <code>pending-reboot</code>: The parameter value will be applied after the cluster reboots.</p> </li> <li> <p> <code>applying</code>: The parameter value is being applied to the database.</p> </li> <li> <p> <code>invalid-parameter</code>: Cannot apply the parameter value because it has an invalid value or syntax.</p> </li> <li> <p> <code>apply-deferred</code>: The parameter contains static property changes. The changes are deferred until the cluster reboots.</p> </li> <li> <p> <code>apply-error</code>: Cannot connect to the cluster. The parameter change will be applied after the cluster reboots.</p> </li> <li> <p> <code>unknown-error</code>: Cannot apply the parameter change right now. The change will be applied after the cluster reboots.</p> </li> </ul>',
        }),
      ]),
    ),
    ParameterApplyErrorDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The error that prevented the parameter from being applied to the database.',
        }),
      ]),
    ),
  },
  { ref: 'ClusterParameterStatus', description: 'Describes the status of a parameter group.' },
)

export type ClusterParameterStatus = Static<typeof ClusterParameterStatusSchema>

export const ClusterParameterStatusListSchema = Type.Array(ClusterParameterStatusSchema, {
  ref: 'ClusterParameterStatusList',
})

export type ClusterParameterStatusList = Static<typeof ClusterParameterStatusListSchema>

export const ClusterParameterGroupStatusSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cluster parameter group.' }),
      ]),
    ),
    ParameterApplyStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of parameter updates.' })]),
    ),
    ClusterParameterStatusList: Type.Optional(
      Type.Intersect([
        ClusterParameterStatusListSchema,
        Type.Any({
          description:
            '<p>The list of parameter statuses.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ClusterParameterGroupStatus', description: 'Describes the status of a parameter group.' },
)

export type ClusterParameterGroupStatus = Static<typeof ClusterParameterGroupStatusSchema>

export const ClusterParameterGroupStatusListSchema = Type.Array(
  Type.Intersect([ClusterParameterGroupStatusSchema, Type.Any()]),
  { ref: 'ClusterParameterGroupStatusList' },
)

export type ClusterParameterGroupStatusList = Static<typeof ClusterParameterGroupStatusListSchema>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const PendingModifiedValuesSchema = Type.Object(
  {
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pending or in-progress change of the admin user password for the cluster.',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The pending or in-progress change of the cluster's node type." }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The pending or in-progress change of the number of nodes in the cluster.',
        }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pending or in-progress change of the cluster type.' }),
      ]),
    ),
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The pending or in-progress change of the service version.' }),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The pending or in-progress change of the automated snapshot retention period.',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The pending or in-progress change of the new identifier for the cluster.',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The pending or in-progress change of the ability to connect to the cluster from the public network.',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the maintenance track that the cluster will change to during the next maintenance window.',
        }),
      ]),
    ),
    EncryptionType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The encryption type for a cluster. Possible values are: KMS and None. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingModifiedValues',
    description:
      'Describes cluster attributes that are in a pending state. A change to one or more the attributes was requested and is in progress or will be applied.',
  },
)

export type PendingModifiedValues = Static<typeof PendingModifiedValuesSchema>

export const RestoreStatusSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the restore action. Returns starting, restoring, completed, or failed.',
        }),
      ]),
    ),
    CurrentRestoreRateInMegaBytesPerSecond: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The number of megabytes per second being transferred from the backup storage. Returns the average rate for a completed backup. This field is only updated when you restore to DC2 and DS2 node types. ',
        }),
      ]),
    ),
    SnapshotSizeInMegaBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The size of the set of snapshot data used to restore the cluster. This field is only updated when you restore to DC2 and DS2 node types. ',
        }),
      ]),
    ),
    ProgressInMegaBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of megabytes that have been transferred from snapshot storage. This field is only updated when you restore to DC2 and DS2 node types. ',
        }),
      ]),
    ),
    ElapsedTimeInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time an in-progress restore has been running, or the amount of time it took a completed restore to finish. This field is only updated when you restore to DC2 and DS2 node types. ',
        }),
      ]),
    ),
    EstimatedTimeToCompletionInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimate of the time remaining before the restore will complete. Returns 0 for a completed restore. This field is only updated when you restore to DC2 and DS2 node types. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RestoreStatus',
    description:
      'Describes the status of a cluster restore action. Returns null if the cluster was not created by restoring a snapshot.',
  },
)

export type RestoreStatus = Static<typeof RestoreStatusSchema>

export const DataTransferProgressSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the status of the cluster. While the transfer is in progress the status is <code>transferringdata</code>.',
        }),
      ]),
    ),
    CurrentRateInMegaBytesPerSecond: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({ description: "Describes the data transfer rate in MB's per second." }),
      ]),
    ),
    TotalDataInMegaBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'Describes the total amount of data to be transfered in megabytes.',
        }),
      ]),
    ),
    DataTransferredInMegaBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: "Describes the total amount of data that has been transfered in MB's.",
        }),
      ]),
    ),
    EstimatedTimeToCompletionInSeconds: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'Describes the estimated number of seconds remaining to complete the transfer.',
        }),
      ]),
    ),
    ElapsedTimeInSeconds: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'Describes the number of seconds that have elapsed during the data transfer.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataTransferProgress',
    description:
      'Describes the status of a cluster while it is in the process of resizing with an incremental resize.',
  },
)

export type DataTransferProgress = Static<typeof DataTransferProgressSchema>

export const HsmStatusSchema = Type.Object(
  {
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
        }),
      ]),
    ),
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Reports whether the Amazon Redshift cluster has finished applying any HSM settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
        }),
      ]),
    ),
  },
  { ref: 'HsmStatus', description: 'Describes the status of changes to HSM settings.' },
)

export type HsmStatus = Static<typeof HsmStatusSchema>

export const ClusterSnapshotCopyStatusSchema = Type.Object(
  {
    DestinationRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The destination region that snapshots are automatically copied to when cross-region snapshot copy is enabled.',
        }),
      ]),
    ),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of days that automated snapshots are retained in the destination region after they are copied from a source region.',
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of days that automated snapshots are retained in the destination region after they are copied from a source region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        }),
      ]),
    ),
    SnapshotCopyGrantName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the snapshot copy grant.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterSnapshotCopyStatus',
    description:
      'Returns the destination region and retention period that are configured for cross-region snapshot copy.',
  },
)

export type ClusterSnapshotCopyStatus = Static<typeof ClusterSnapshotCopyStatusSchema>

export const ClusterNodeSchema = Type.Object(
  {
    NodeRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Whether the node is a leader node or a compute node.' }),
      ]),
    ),
    PrivateIPAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IP address of a node within a cluster.' }),
      ]),
    ),
    PublicIPAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public IP address of a node within a cluster.' }),
      ]),
    ),
  },
  { ref: 'ClusterNode', description: 'The identifier of a node in a cluster.' },
)

export type ClusterNode = Static<typeof ClusterNodeSchema>

export const ClusterNodesListSchema = Type.Array(ClusterNodeSchema, { ref: 'ClusterNodesList' })

export type ClusterNodesList = Static<typeof ClusterNodesListSchema>

export const ElasticIpStatusSchema = Type.Object(
  {
    ElasticIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The elastic IP (EIP) address for the cluster.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the elastic IP (EIP) address.' }),
      ]),
    ),
  },
  { ref: 'ElasticIpStatus', description: 'Describes the status of the elastic IP (EIP) address.' },
)

export type ElasticIpStatus = Static<typeof ElasticIpStatusSchema>

export const ClusterIamRoleSchema = Type.Object(
  {
    IamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role, for example, <code>arn:aws:iam::123456789012:role/RedshiftCopyUnload</code>. ',
        }),
      ]),
    ),
    ApplyStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A value that describes the status of the IAM role's association with an Amazon Redshift cluster.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The role is available for use by the cluster.</p> </li> <li> <p> <code>adding</code>: The role is in the process of being associated with the cluster.</p> </li> <li> <p> <code>removing</code>: The role is in the process of being disassociated with the cluster.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterIamRole',
    description:
      'An Identity and Access Management (IAM) role that can be used by the associated Amazon Redshift cluster to access other Amazon Web Services services.',
  },
)

export type ClusterIamRole = Static<typeof ClusterIamRoleSchema>

export const ClusterIamRoleListSchema = Type.Array(
  Type.Intersect([ClusterIamRoleSchema, Type.Any()]),
  { ref: 'ClusterIamRoleList' },
)

export type ClusterIamRoleList = Static<typeof ClusterIamRoleListSchema>

export const PendingActionsListSchema = Type.Array(StringSchema, { ref: 'PendingActionsList' })

export type PendingActionsList = Static<typeof PendingActionsListSchema>

export const DeferredMaintenanceWindowSchema = Type.Object(
  {
    DeferMaintenanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the maintenance window.' }),
      ]),
    ),
    DeferMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            ' A timestamp for the beginning of the time period when we defer maintenance.',
        }),
      ]),
    ),
    DeferMaintenanceEndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: ' A timestamp for the end of the time period when we defer maintenance.',
        }),
      ]),
    ),
  },
  { ref: 'DeferredMaintenanceWindow', description: 'Describes a deferred maintenance window' },
)

export type DeferredMaintenanceWindow = Static<typeof DeferredMaintenanceWindowSchema>

export const DeferredMaintenanceWindowsListSchema = Type.Array(
  Type.Intersect([DeferredMaintenanceWindowSchema, Type.Any()]),
  { ref: 'DeferredMaintenanceWindowsList' },
)

export type DeferredMaintenanceWindowsList = Static<typeof DeferredMaintenanceWindowsListSchema>

export const ScheduleStateSchema = Type.Union(
  [Type.Literal('MODIFYING'), Type.Literal('ACTIVE'), Type.Literal('FAILED')],
  { ref: 'ScheduleState' },
)

export type ScheduleState = Static<typeof ScheduleStateSchema>

export const ResizeInfoSchema = Type.Object(
  {
    ResizeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Returns the value <code>ClassicResize</code>.' }),
      ]),
    ),
    AllowCancelResize: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean value indicating if the resize operation can be cancelled.',
        }),
      ]),
    ),
  },
  { ref: 'ResizeInfo', description: 'Describes a resize operation.' },
)

export type ResizeInfo = Static<typeof ResizeInfoSchema>

export const AquaStatusSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('applying')],
  { ref: 'AquaStatus' },
)

export type AquaStatus = Static<typeof AquaStatusSchema>

export const AquaConfigurationStatusSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('auto')],
  { ref: 'AquaConfigurationStatus' },
)

export type AquaConfigurationStatus = Static<typeof AquaConfigurationStatusSchema>

export const AquaConfigurationSchema = Type.Object(
  {
    AquaStatus: Type.Optional(
      Type.Intersect([
        AquaStatusSchema,
        Type.Any({
          description:
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
    AquaConfigurationStatus: Type.Optional(
      Type.Intersect([
        AquaConfigurationStatusSchema,
        Type.Any({
          description:
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
  },
  {
    ref: 'AquaConfiguration',
    description:
      'The operation that uses this structure is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
  },
)

export type AquaConfiguration = Static<typeof AquaConfigurationSchema>

export const ReservedNodeExchangeStatusTypeSchema = Type.Union(
  [
    Type.Literal('REQUESTED'),
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('RETRYING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ReservedNodeExchangeStatusType' },
)

export type ReservedNodeExchangeStatusType = Static<typeof ReservedNodeExchangeStatusTypeSchema>

export const ReservedNodeExchangeStatusSchema = Type.Object(
  {
    ReservedNodeExchangeRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the reserved-node exchange request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReservedNodeExchangeStatusTypeSchema,
        Type.Any({
          description:
            'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
        }),
      ]),
    ),
    RequestTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'A date and time that indicate when the reserved-node exchange was requested.',
        }),
      ]),
    ),
    SourceReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the source reserved node.' }),
      ]),
    ),
    SourceReservedNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The source reserved-node type, for example ds2.xlarge.' }),
      ]),
    ),
    SourceReservedNodeCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The source reserved-node count in the cluster.' }),
      ]),
    ),
    TargetReservedNodeOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the target reserved node offering.' }),
      ]),
    ),
    TargetReservedNodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The node type of the target reserved node, for example ra3.4xlarge.',
        }),
      ]),
    ),
    TargetReservedNodeCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The count of target reserved nodes in the cluster.' }),
      ]),
    ),
  },
  {
    ref: 'ReservedNodeExchangeStatus',
    description:
      'Reserved-node status details, such as the source reserved-node identifier, the target reserved-node identifier, the node type, the node count, and other details.',
  },
)

export type ReservedNodeExchangeStatus = Static<typeof ReservedNodeExchangeStatusSchema>

export const ClusterSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier of the cluster.' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type for the nodes in the cluster.' }),
      ]),
    ),
    ClusterStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The current state of the cluster. Possible values are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>available, prep-for-resize</code> </p> </li> <li> <p> <code>available, resize-cleanup</code> </p> </li> <li> <p> <code>cancelling-resize</code> </p> </li> <li> <p> <code>creating</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>final-snapshot</code> </p> </li> <li> <p> <code>hardware-failure</code> </p> </li> <li> <p> <code>incompatible-hsm</code> </p> </li> <li> <p> <code>incompatible-network</code> </p> </li> <li> <p> <code>incompatible-parameters</code> </p> </li> <li> <p> <code>incompatible-restore</code> </p> </li> <li> <p> <code>modifying</code> </p> </li> <li> <p> <code>paused</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>renaming</code> </p> </li> <li> <p> <code>resizing</code> </p> </li> <li> <p> <code>rotating-keys</code> </p> </li> <li> <p> <code>storage-full</code> </p> </li> <li> <p> <code>updating-hsm</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ClusterAvailabilityStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The availability status of the cluster for queries. Possible values are the following:</p> <ul> <li> <p>Available - The cluster is available for queries. </p> </li> <li> <p>Unavailable - The cluster is not available for queries.</p> </li> <li> <p>Maintenance - The cluster is intermittently available for queries due to maintenance activities.</p> </li> <li> <p>Modifying - The cluster is intermittently available for queries due to changes that modify the cluster.</p> </li> <li> <p>Failed - The cluster failed and is not available for queries.</p> </li> </ul>',
        }),
      ]),
    ),
    ModifyStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The status of a modify operation, if any, initiated for the cluster.',
        }),
      ]),
    ),
    MasterUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The admin user name for the cluster. This name is used to connect to the database that is specified in the <b>DBName</b> parameter. ',
        }),
      ]),
    ),
    DBName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the initial database that was created when the cluster was created. This same name is returned for the life of the cluster. If an initial database was not specified, a database named <code>dev</code>dev was created by default. ',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([EndpointSchema, Type.Any({ description: 'The connection endpoint.' })]),
    ),
    ClusterCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time that the cluster was created.' }),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of days that automatic cluster snapshots are retained.',
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
        }),
      ]),
    ),
    ClusterSecurityGroups: Type.Optional(
      Type.Intersect([
        ClusterSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            '<p>A list of cluster security group that are associated with the cluster. Each security group is represented by an element that contains <code>ClusterSecurityGroup.Name</code> and <code>ClusterSecurityGroup.Status</code> subelements. </p> <p>Cluster security groups are used when the cluster is not created in an Amazon Virtual Private Cloud (VPC). Clusters that are created in a VPC use VPC security groups, which are listed by the <b>VpcSecurityGroups</b> parameter. </p>',
        }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'A list of Amazon Virtual Private Cloud (Amazon VPC) security groups that are associated with the cluster. This parameter is returned only if the cluster is in a VPC.',
        }),
      ]),
    ),
    ClusterParameterGroups: Type.Optional(
      Type.Intersect([
        ClusterParameterGroupStatusListSchema,
        Type.Any({
          description:
            'The list of cluster parameter groups that are associated with this cluster. Each parameter group in the list is returned with its status.',
        }),
      ]),
    ),
    ClusterSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the subnet group that is associated with the cluster. This parameter is valid only when the cluster is in a VPC.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the VPC the cluster is in, if the cluster is in a VPC.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Availability Zone in which the cluster is located.',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The weekly time range, in Universal Coordinated Time (UTC), during which system maintenance can occur.',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(
      Type.Intersect([
        PendingModifiedValuesSchema,
        Type.Any({
          description:
            'A value that, if present, indicates that changes to the cluster are pending. Specific pending changes are identified by subelements.',
        }),
      ]),
    ),
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version ID of the Amazon Redshift engine that is running on the cluster.',
        }),
      ]),
    ),
    AllowVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that, if <code>true</code>, indicates that major version upgrades will be applied automatically to the cluster during the maintenance window. ',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of compute nodes in the cluster.' }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that, if <code>true</code>, indicates that the cluster can be accessed from a public network.',
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that, if <code>true</code>, indicates that data in the cluster is encrypted at rest.',
        }),
      ]),
    ),
    RestoreStatus: Type.Optional(
      Type.Intersect([
        RestoreStatusSchema,
        Type.Any({
          description:
            'A value that describes the status of a cluster restore action. This parameter returns null if the cluster was not created by restoring a snapshot.',
        }),
      ]),
    ),
    DataTransferProgress: Type.Optional(
      Type.Intersect([DataTransferProgressSchema, Type.Any({ description: '<p/>' })]),
    ),
    HsmStatus: Type.Optional(
      Type.Intersect([
        HsmStatusSchema,
        Type.Any({
          description:
            '<p>A value that reports whether the Amazon Redshift cluster has finished applying any hardware security module (HSM) settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
        }),
      ]),
    ),
    ClusterSnapshotCopyStatus: Type.Optional(
      Type.Intersect([
        ClusterSnapshotCopyStatusSchema,
        Type.Any({
          description:
            'A value that returns the destination region and retention period that are configured for cross-region snapshot copy.',
        }),
      ]),
    ),
    ClusterPublicKey: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The public key for the cluster.' })]),
    ),
    ClusterNodes: Type.Optional(
      Type.Intersect([
        ClusterNodesListSchema,
        Type.Any({ description: 'The nodes in the cluster.' }),
      ]),
    ),
    ElasticIpStatus: Type.Optional(
      Type.Intersect([
        ElasticIpStatusSchema,
        Type.Any({ description: 'The status of the elastic IP (EIP) address.' }),
      ]),
    ),
    ClusterRevisionNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The specific revision number of the database in the cluster.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key ID of the encryption key used to encrypt data in the cluster.',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    IamRoles: Type.Optional(
      Type.Intersect([
        ClusterIamRoleListSchema,
        Type.Any({
          description:
            'A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.',
        }),
      ]),
    ),
    PendingActions: Type.Optional(
      Type.Intersect([
        PendingActionsListSchema,
        Type.Any({ description: 'Cluster operations that are waiting to be started.' }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the maintenance track for the cluster.' }),
      ]),
    ),
    ElasticResizeNumberOfNodeOptions: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The number of nodes that you can resize the cluster to with the elastic resize method. ',
        }),
      ]),
    ),
    DeferredMaintenanceWindows: Type.Optional(
      Type.Intersect([
        DeferredMaintenanceWindowsListSchema,
        Type.Any({
          description: 'Describes a group of <code>DeferredMaintenanceWindow</code> objects.',
        }),
      ]),
    ),
    SnapshotScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the cluster snapshot schedule.' }),
      ]),
    ),
    SnapshotScheduleState: Type.Optional(
      Type.Intersect([
        ScheduleStateSchema,
        Type.Any({ description: 'The current state of the cluster snapshot schedule.' }),
      ]),
    ),
    ExpectedNextSnapshotScheduleTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date and time when the next snapshot is expected to be taken for clusters with a valid snapshot schedule and backups enabled. ',
        }),
      ]),
    ),
    ExpectedNextSnapshotScheduleTimeStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The status of next expected snapshot for clusters having a valid snapshot schedule and backups enabled. Possible values are the following:</p> <ul> <li> <p>OnTrack - The next snapshot is expected to be taken on time. </p> </li> <li> <p>Pending - The next snapshot is pending to be taken. </p> </li> </ul>',
        }),
      ]),
    ),
    NextMaintenanceWindowStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time in UTC when system maintenance can begin.' }),
      ]),
    ),
    ResizeInfo: Type.Optional(
      Type.Intersect([
        ResizeInfoSchema,
        Type.Any({
          description:
            '<p>Returns the following:</p> <ul> <li> <p>AllowCancelResize: a boolean value indicating if the resize operation can be cancelled.</p> </li> <li> <p>ResizeType: Returns ClassicResize</p> </li> </ul>',
        }),
      ]),
    ),
    AvailabilityZoneRelocationStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Describes the status of the Availability Zone relocation operation.',
        }),
      ]),
    ),
    ClusterNamespaceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The namespace Amazon Resource Name (ARN) of the cluster.' }),
      ]),
    ),
    TotalStorageCapacityInMegaBytes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({ description: 'The total storage capacity of the cluster in megabytes. ' }),
      ]),
    ),
    AquaConfiguration: Type.Optional(
      Type.Intersect([
        AquaConfigurationSchema,
        Type.Any({
          description:
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
    DefaultIamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the IAM role set as default for the cluster.',
        }),
      ]),
    ),
    ReservedNodeExchangeStatus: Type.Optional(
      Type.Intersect([
        ReservedNodeExchangeStatusSchema,
        Type.Any({
          description:
            'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
        }),
      ]),
    ),
  },
  { ref: 'Cluster', description: 'Describes a cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const CreateClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'CreateClusterResult' },
)

export type CreateClusterResult = Static<typeof CreateClusterResultSchema>

export const ClusterAlreadyExistsFaultSchema = Type.Any({ ref: 'ClusterAlreadyExistsFault' })

export type ClusterAlreadyExistsFault = Static<typeof ClusterAlreadyExistsFaultSchema>

export const InsufficientClusterCapacityFaultSchema = Type.Any({
  ref: 'InsufficientClusterCapacityFault',
})

export type InsufficientClusterCapacityFault = Static<typeof InsufficientClusterCapacityFaultSchema>

export const ClusterParameterGroupNotFoundFaultSchema = Type.Any({
  ref: 'ClusterParameterGroupNotFoundFault',
})

export type ClusterParameterGroupNotFoundFault = Static<
  typeof ClusterParameterGroupNotFoundFaultSchema
>

export const ClusterQuotaExceededFaultSchema = Type.Any({ ref: 'ClusterQuotaExceededFault' })

export type ClusterQuotaExceededFault = Static<typeof ClusterQuotaExceededFaultSchema>

export const NumberOfNodesQuotaExceededFaultSchema = Type.Any({
  ref: 'NumberOfNodesQuotaExceededFault',
})

export type NumberOfNodesQuotaExceededFault = Static<typeof NumberOfNodesQuotaExceededFaultSchema>

export const NumberOfNodesPerClusterLimitExceededFaultSchema = Type.Any({
  ref: 'NumberOfNodesPerClusterLimitExceededFault',
})

export type NumberOfNodesPerClusterLimitExceededFault = Static<
  typeof NumberOfNodesPerClusterLimitExceededFaultSchema
>

export const ClusterSubnetGroupNotFoundFaultSchema = Type.Any({
  ref: 'ClusterSubnetGroupNotFoundFault',
})

export type ClusterSubnetGroupNotFoundFault = Static<typeof ClusterSubnetGroupNotFoundFaultSchema>

export const InvalidVPCNetworkStateFaultSchema = Type.Any({ ref: 'InvalidVPCNetworkStateFault' })

export type InvalidVPCNetworkStateFault = Static<typeof InvalidVPCNetworkStateFaultSchema>

export const InvalidClusterSubnetGroupStateFaultSchema = Type.Any({
  ref: 'InvalidClusterSubnetGroupStateFault',
})

export type InvalidClusterSubnetGroupStateFault = Static<
  typeof InvalidClusterSubnetGroupStateFaultSchema
>

export const InvalidSubnetSchema = Type.Any({ ref: 'InvalidSubnet' })

export type InvalidSubnet = Static<typeof InvalidSubnetSchema>

export const UnauthorizedOperationSchema = Type.Any({ ref: 'UnauthorizedOperation' })

export type UnauthorizedOperation = Static<typeof UnauthorizedOperationSchema>

export const HsmClientCertificateNotFoundFaultSchema = Type.Any({
  ref: 'HsmClientCertificateNotFoundFault',
})

export type HsmClientCertificateNotFoundFault = Static<
  typeof HsmClientCertificateNotFoundFaultSchema
>

export const HsmConfigurationNotFoundFaultSchema = Type.Any({
  ref: 'HsmConfigurationNotFoundFault',
})

export type HsmConfigurationNotFoundFault = Static<typeof HsmConfigurationNotFoundFaultSchema>

export const InvalidElasticIpFaultSchema = Type.Any({ ref: 'InvalidElasticIpFault' })

export type InvalidElasticIpFault = Static<typeof InvalidElasticIpFaultSchema>

export const TagLimitExceededFaultSchema = Type.Any({ ref: 'TagLimitExceededFault' })

export type TagLimitExceededFault = Static<typeof TagLimitExceededFaultSchema>

export const InvalidTagFaultSchema = Type.Any({ ref: 'InvalidTagFault' })

export type InvalidTagFault = Static<typeof InvalidTagFaultSchema>

export const InvalidClusterTrackFaultSchema = Type.Any({ ref: 'InvalidClusterTrackFault' })

export type InvalidClusterTrackFault = Static<typeof InvalidClusterTrackFaultSchema>

export const SnapshotScheduleNotFoundFaultSchema = Type.Any({
  ref: 'SnapshotScheduleNotFoundFault',
})

export type SnapshotScheduleNotFoundFault = Static<typeof SnapshotScheduleNotFoundFaultSchema>

export const ClusterParameterGroupSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cluster parameter group.' }),
      ]),
    ),
    ParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cluster parameter group family that this cluster parameter group is compatible with.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the parameter group.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster parameter group.' }),
      ]),
    ),
  },
  { ref: 'ClusterParameterGroup', description: 'Describes a parameter group.' },
)

export type ClusterParameterGroup = Static<typeof ClusterParameterGroupSchema>

export const CreateClusterParameterGroupResultSchema = Type.Object(
  { ClusterParameterGroup: Type.Optional(ClusterParameterGroupSchema) },
  { ref: 'CreateClusterParameterGroupResult' },
)

export type CreateClusterParameterGroupResult = Static<
  typeof CreateClusterParameterGroupResultSchema
>

export const ClusterParameterGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'ClusterParameterGroupQuotaExceededFault',
})

export type ClusterParameterGroupQuotaExceededFault = Static<
  typeof ClusterParameterGroupQuotaExceededFaultSchema
>

export const ClusterParameterGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'ClusterParameterGroupAlreadyExistsFault',
})

export type ClusterParameterGroupAlreadyExistsFault = Static<
  typeof ClusterParameterGroupAlreadyExistsFaultSchema
>

export const CreateClusterSecurityGroupResultSchema = Type.Object(
  { ClusterSecurityGroup: Type.Optional(ClusterSecurityGroupSchema) },
  { ref: 'CreateClusterSecurityGroupResult' },
)

export type CreateClusterSecurityGroupResult = Static<typeof CreateClusterSecurityGroupResultSchema>

export const ClusterSecurityGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'ClusterSecurityGroupAlreadyExistsFault',
})

export type ClusterSecurityGroupAlreadyExistsFault = Static<
  typeof ClusterSecurityGroupAlreadyExistsFaultSchema
>

export const ClusterSecurityGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'ClusterSecurityGroupQuotaExceededFault',
})

export type ClusterSecurityGroupQuotaExceededFault = Static<
  typeof ClusterSecurityGroupQuotaExceededFaultSchema
>

export const CreateClusterSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'CreateClusterSnapshotResult' },
)

export type CreateClusterSnapshotResult = Static<typeof CreateClusterSnapshotResultSchema>

export const SupportedPlatformSchema = Type.Object(
  { Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })])) },
  {
    ref: 'SupportedPlatform',
    description: 'A list of supported platforms for orderable clusters.',
  },
)

export type SupportedPlatform = Static<typeof SupportedPlatformSchema>

export const SupportedPlatformsListSchema = Type.Array(
  Type.Intersect([SupportedPlatformSchema, Type.Any()]),
  { ref: 'SupportedPlatformsList' },
)

export type SupportedPlatformsList = Static<typeof SupportedPlatformsListSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the availability zone.' }),
      ]),
    ),
    SupportedPlatforms: Type.Optional(
      Type.Intersect([SupportedPlatformsListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'AvailabilityZone', description: 'Describes an availability zone.' },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SubnetSchema = Type.Object(
  {
    SubnetIdentifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of the subnet.' })]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([AvailabilityZoneSchema, Type.Any({ description: '<p/>' })]),
    ),
    SubnetStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the subnet.' })]),
    ),
  },
  { ref: 'Subnet', description: 'Describes a subnet.' },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(Type.Intersect([SubnetSchema, Type.Any()]), {
  ref: 'SubnetList',
})

export type SubnetList = Static<typeof SubnetListSchema>

export const ClusterSubnetGroupSchema = Type.Object(
  {
    ClusterSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cluster subnet group.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cluster subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The VPC ID of the cluster subnet group.' }),
      ]),
    ),
    SubnetGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the cluster subnet group. Possible values are <code>Complete</code>, <code>Incomplete</code> and <code>Invalid</code>. ',
        }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({ description: 'A list of the VPC <a>Subnet</a> elements. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster subnet group.' }),
      ]),
    ),
  },
  { ref: 'ClusterSubnetGroup', description: 'Describes a subnet group.' },
)

export type ClusterSubnetGroup = Static<typeof ClusterSubnetGroupSchema>

export const CreateClusterSubnetGroupResultSchema = Type.Object(
  { ClusterSubnetGroup: Type.Optional(ClusterSubnetGroupSchema) },
  { ref: 'CreateClusterSubnetGroupResult' },
)

export type CreateClusterSubnetGroupResult = Static<typeof CreateClusterSubnetGroupResultSchema>

export const ClusterSubnetGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'ClusterSubnetGroupAlreadyExistsFault',
})

export type ClusterSubnetGroupAlreadyExistsFault = Static<
  typeof ClusterSubnetGroupAlreadyExistsFaultSchema
>

export const ClusterSubnetGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'ClusterSubnetGroupQuotaExceededFault',
})

export type ClusterSubnetGroupQuotaExceededFault = Static<
  typeof ClusterSubnetGroupQuotaExceededFaultSchema
>

export const ClusterSubnetQuotaExceededFaultSchema = Type.Any({
  ref: 'ClusterSubnetQuotaExceededFault',
})

export type ClusterSubnetQuotaExceededFault = Static<typeof ClusterSubnetQuotaExceededFaultSchema>

export const EndpointAccessSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The cluster identifier of the cluster associated with the endpoint.',
        }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID of the owner of the cluster.',
        }),
      ]),
    ),
    SubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The subnet group name where Amazon Redshift chooses to deploy the endpoint.',
        }),
      ]),
    ),
    EndpointStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the endpoint.' })]),
    ),
    EndpointName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the endpoint.' })]),
    ),
    EndpointCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time (UTC) that the endpoint was created.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port number on which the cluster accepts incoming connections.',
        }),
      ]),
    ),
    Address: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS address of the endpoint.' })]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({ description: 'The security groups associated with the endpoint.' }),
      ]),
    ),
    VpcEndpoint: Type.Optional(VpcEndpointSchema),
  },
  { ref: 'EndpointAccess', description: 'Describes a Redshift-managed VPC endpoint.' },
)

export type EndpointAccess = Static<typeof EndpointAccessSchema>

export const AccessToClusterDeniedFaultSchema = Type.Any({ ref: 'AccessToClusterDeniedFault' })

export type AccessToClusterDeniedFault = Static<typeof AccessToClusterDeniedFaultSchema>

export const EndpointsPerClusterLimitExceededFaultSchema = Type.Any({
  ref: 'EndpointsPerClusterLimitExceededFault',
})

export type EndpointsPerClusterLimitExceededFault = Static<
  typeof EndpointsPerClusterLimitExceededFaultSchema
>

export const EndpointsPerAuthorizationLimitExceededFaultSchema = Type.Any({
  ref: 'EndpointsPerAuthorizationLimitExceededFault',
})

export type EndpointsPerAuthorizationLimitExceededFault = Static<
  typeof EndpointsPerAuthorizationLimitExceededFaultSchema
>

export const EndpointAlreadyExistsFaultSchema = Type.Any({ ref: 'EndpointAlreadyExistsFault' })

export type EndpointAlreadyExistsFault = Static<typeof EndpointAlreadyExistsFaultSchema>

export const SourceIdsListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SourceIdsList',
})

export type SourceIdsList = Static<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'EventCategoriesList',
})

export type EventCategoriesList = Static<typeof EventCategoriesListSchema>

export const EventSubscriptionSchema = Type.Object(
  {
    CustomerAwsId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account associated with the Amazon Redshift event notification subscription.',
        }),
      ]),
    ),
    CustSubscriptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Amazon Redshift event notification subscription.',
        }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon SNS topic used by the event notification subscription.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the Amazon Redshift event notification subscription.</p> <p>Constraints:</p> <ul> <li> <p>Can be one of the following: active | no-permission | topic-not-exist</p> </li> <li> <p>The status "no-permission" indicates that Amazon Redshift no longer has permission to post to the Amazon SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p> </li> </ul>',
        }),
      ]),
    ),
    SubscriptionCreationTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date and time the Amazon Redshift event notification subscription was created.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The source type of the events returned by the Amazon Redshift event notification, such as cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, or scheduled-action. ',
        }),
      ]),
    ),
    SourceIdsList: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            'A list of the sources that publish events to the Amazon Redshift event notification subscription.',
        }),
      ]),
    ),
    EventCategoriesList: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            '<p>The list of Amazon Redshift event categories specified in the event notification subscription.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The event severity specified in the Amazon Redshift event notification subscription.</p> <p>Values: ERROR, INFO</p>',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value indicating whether the subscription is enabled; <code>true</code> indicates that the subscription is enabled.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the event subscription.' }),
      ]),
    ),
  },
  { ref: 'EventSubscription', description: 'Describes event subscriptions.' },
)

export type EventSubscription = Static<typeof EventSubscriptionSchema>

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

export const SubscriptionEventIdNotFoundFaultSchema = Type.Any({
  ref: 'SubscriptionEventIdNotFoundFault',
})

export type SubscriptionEventIdNotFoundFault = Static<typeof SubscriptionEventIdNotFoundFaultSchema>

export const SubscriptionCategoryNotFoundFaultSchema = Type.Any({
  ref: 'SubscriptionCategoryNotFoundFault',
})

export type SubscriptionCategoryNotFoundFault = Static<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const SubscriptionSeverityNotFoundFaultSchema = Type.Any({
  ref: 'SubscriptionSeverityNotFoundFault',
})

export type SubscriptionSeverityNotFoundFault = Static<
  typeof SubscriptionSeverityNotFoundFaultSchema
>

export const SourceNotFoundFaultSchema = Type.Any({ ref: 'SourceNotFoundFault' })

export type SourceNotFoundFault = Static<typeof SourceNotFoundFaultSchema>

export const HsmClientCertificateSchema = Type.Object(
  {
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the HSM client certificate.' }),
      ]),
    ),
    HsmClientCertificatePublicKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The public key that the Amazon Redshift cluster will use to connect to the HSM. You must register the public key in the HSM.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the HSM client certificate.' }),
      ]),
    ),
  },
  {
    ref: 'HsmClientCertificate',
    description:
      'Returns information about an HSM client certificate. The certificate is stored in a secure Hardware Storage Module (HSM), and used by the Amazon Redshift cluster to encrypt data files.',
  },
)

export type HsmClientCertificate = Static<typeof HsmClientCertificateSchema>

export const CreateHsmClientCertificateResultSchema = Type.Object(
  { HsmClientCertificate: Type.Optional(HsmClientCertificateSchema) },
  { ref: 'CreateHsmClientCertificateResult' },
)

export type CreateHsmClientCertificateResult = Static<typeof CreateHsmClientCertificateResultSchema>

export const HsmClientCertificateAlreadyExistsFaultSchema = Type.Any({
  ref: 'HsmClientCertificateAlreadyExistsFault',
})

export type HsmClientCertificateAlreadyExistsFault = Static<
  typeof HsmClientCertificateAlreadyExistsFaultSchema
>

export const HsmClientCertificateQuotaExceededFaultSchema = Type.Any({
  ref: 'HsmClientCertificateQuotaExceededFault',
})

export type HsmClientCertificateQuotaExceededFault = Static<
  typeof HsmClientCertificateQuotaExceededFaultSchema
>

export const HsmConfigurationSchema = Type.Object(
  {
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Amazon Redshift HSM configuration.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A text description of the HSM configuration.' }),
      ]),
    ),
    HsmIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address that the Amazon Redshift cluster must use to access the HSM.',
        }),
      ]),
    ),
    HsmPartitionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the HSM configuration.' }),
      ]),
    ),
  },
  {
    ref: 'HsmConfiguration',
    description:
      'Returns information about an HSM configuration, which is an object that describes to Amazon Redshift clusters the information they require to connect to an HSM where they can store database encryption keys.',
  },
)

export type HsmConfiguration = Static<typeof HsmConfigurationSchema>

export const CreateHsmConfigurationResultSchema = Type.Object(
  { HsmConfiguration: Type.Optional(HsmConfigurationSchema) },
  { ref: 'CreateHsmConfigurationResult' },
)

export type CreateHsmConfigurationResult = Static<typeof CreateHsmConfigurationResultSchema>

export const HsmConfigurationAlreadyExistsFaultSchema = Type.Any({
  ref: 'HsmConfigurationAlreadyExistsFault',
})

export type HsmConfigurationAlreadyExistsFault = Static<
  typeof HsmConfigurationAlreadyExistsFaultSchema
>

export const HsmConfigurationQuotaExceededFaultSchema = Type.Any({
  ref: 'HsmConfigurationQuotaExceededFault',
})

export type HsmConfigurationQuotaExceededFault = Static<
  typeof HsmConfigurationQuotaExceededFaultSchema
>

export const ResizeClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the cluster to resize.' }),
    ]),
    ClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new cluster type for the specified cluster.' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
        }),
      ]),
    ),
    Classic: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
        }),
      ]),
    ),
    ReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the reserved node.' }),
      ]),
    ),
    TargetReservedNodeOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the target reserved node offering.' }),
      ]),
    ),
  },
  {
    ref: 'ResizeClusterMessage',
    description:
      'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
  },
)

export type ResizeClusterMessage = Static<typeof ResizeClusterMessageSchema>

export const PauseClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the cluster to be paused.' }),
    ]),
  },
  {
    ref: 'PauseClusterMessage',
    description:
      'Describes a pause cluster operation. For example, a scheduled action to run the <code>PauseCluster</code> API operation. ',
  },
)

export type PauseClusterMessage = Static<typeof PauseClusterMessageSchema>

export const ResumeClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the cluster to be resumed.' }),
    ]),
  },
  {
    ref: 'ResumeClusterMessage',
    description:
      'Describes a resume cluster operation. For example, a scheduled action to run the <code>ResumeCluster</code> API operation. ',
  },
)

export type ResumeClusterMessage = Static<typeof ResumeClusterMessageSchema>

export const ScheduledActionTypeSchema = Type.Object(
  {
    ResizeCluster: Type.Optional(
      Type.Intersect([
        ResizeClusterMessageSchema,
        Type.Any({
          description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
        }),
      ]),
    ),
    PauseCluster: Type.Optional(
      Type.Intersect([
        PauseClusterMessageSchema,
        Type.Any({
          description: 'An action that runs a <code>PauseCluster</code> API operation. ',
        }),
      ]),
    ),
    ResumeCluster: Type.Optional(
      Type.Intersect([
        ResumeClusterMessageSchema,
        Type.Any({
          description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledActionType',
    description:
      'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
  },
)

export type ScheduledActionType = Static<typeof ScheduledActionTypeSchema>

export const ScheduledActionStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DISABLED')],
  { ref: 'ScheduledActionState' },
)

export type ScheduledActionState = Static<typeof ScheduledActionStateSchema>

export const ScheduledActionTimeListSchema = Type.Array(
  Type.Intersect([TStampSchema, Type.Any()]),
  { ref: 'ScheduledActionTimeList' },
)

export type ScheduledActionTimeList = Static<typeof ScheduledActionTimeListSchema>

export const ScheduledActionSchema = Type.Object(
  {
    ScheduledActionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the scheduled action. ' }),
      ]),
    ),
    TargetAction: Type.Optional(
      Type.Intersect([
        ScheduledActionTypeSchema,
        Type.Any({
          description:
            '<p>A JSON format string of the Amazon Redshift API operation with input parameters. </p> <p>"<code>{\\"ResizeCluster\\":{\\"NodeType\\":\\"ds2.8xlarge\\",\\"ClusterIdentifier\\":\\"my-test-cluster\\",\\"NumberOfNodes\\":3}}</code>". </p>',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The schedule for a one-time (at format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour.</p> <p>Format of at expressions is "<code>at(yyyy-mm-ddThh:mm:ss)</code>". For example, "<code>at(2016-03-04T17:27:00)</code>".</p> <p>Format of cron expressions is "<code>cron(Minutes Hours Day-of-month Month Day-of-week Year)</code>". For example, "<code>cron(0 10 ? * MON *)</code>". For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p>',
        }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
        }),
      ]),
    ),
    ScheduledActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the scheduled action. ' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ScheduledActionStateSchema,
        Type.Any({
          description: 'The state of the scheduled action. For example, <code>DISABLED</code>. ',
        }),
      ]),
    ),
    NextInvocations: Type.Optional(
      Type.Intersect([
        ScheduledActionTimeListSchema,
        Type.Any({ description: 'List of times when the scheduled action will run. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger. ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledAction',
    description:
      'Describes a scheduled action. You can use a scheduled action to trigger some Amazon Redshift API operations on a schedule. For information about which API operations can be scheduled, see <a>ScheduledActionType</a>. ',
  },
)

export type ScheduledAction = Static<typeof ScheduledActionSchema>

export const ScheduledActionAlreadyExistsFaultSchema = Type.Any({
  ref: 'ScheduledActionAlreadyExistsFault',
})

export type ScheduledActionAlreadyExistsFault = Static<
  typeof ScheduledActionAlreadyExistsFaultSchema
>

export const ScheduledActionQuotaExceededFaultSchema = Type.Any({
  ref: 'ScheduledActionQuotaExceededFault',
})

export type ScheduledActionQuotaExceededFault = Static<
  typeof ScheduledActionQuotaExceededFaultSchema
>

export const ScheduledActionTypeUnsupportedFaultSchema = Type.Any({
  ref: 'ScheduledActionTypeUnsupportedFault',
})

export type ScheduledActionTypeUnsupportedFault = Static<
  typeof ScheduledActionTypeUnsupportedFaultSchema
>

export const InvalidScheduleFaultSchema = Type.Any({ ref: 'InvalidScheduleFault' })

export type InvalidScheduleFault = Static<typeof InvalidScheduleFaultSchema>

export const InvalidScheduledActionFaultSchema = Type.Any({ ref: 'InvalidScheduledActionFault' })

export type InvalidScheduledActionFault = Static<typeof InvalidScheduledActionFaultSchema>

export const SnapshotCopyGrantSchema = Type.Object(
  {
    SnapshotCopyGrantName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the snapshot copy grant.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier of the encrypted symmetric key in Amazon Web Services KMS to which Amazon Redshift is granted permission.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  {
    ref: 'SnapshotCopyGrant',
    description:
      '<p>The snapshot copy grant that grants Amazon Redshift permission to encrypt copied snapshots with the specified encrypted symmetric key from Amazon Web Services KMS in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
  },
)

export type SnapshotCopyGrant = Static<typeof SnapshotCopyGrantSchema>

export const CreateSnapshotCopyGrantResultSchema = Type.Object(
  { SnapshotCopyGrant: Type.Optional(SnapshotCopyGrantSchema) },
  { ref: 'CreateSnapshotCopyGrantResult' },
)

export type CreateSnapshotCopyGrantResult = Static<typeof CreateSnapshotCopyGrantResultSchema>

export const SnapshotCopyGrantAlreadyExistsFaultSchema = Type.Any({
  ref: 'SnapshotCopyGrantAlreadyExistsFault',
})

export type SnapshotCopyGrantAlreadyExistsFault = Static<
  typeof SnapshotCopyGrantAlreadyExistsFaultSchema
>

export const SnapshotCopyGrantQuotaExceededFaultSchema = Type.Any({
  ref: 'SnapshotCopyGrantQuotaExceededFault',
})

export type SnapshotCopyGrantQuotaExceededFault = Static<
  typeof SnapshotCopyGrantQuotaExceededFaultSchema
>

export const ScheduleDefinitionListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'ScheduleDefinitionList',
})

export type ScheduleDefinitionList = Static<typeof ScheduleDefinitionListSchema>

export const ScheduledSnapshotTimeListSchema = Type.Array(
  Type.Intersect([TStampSchema, Type.Any()]),
  { ref: 'ScheduledSnapshotTimeList' },
)

export type ScheduledSnapshotTimeList = Static<typeof ScheduledSnapshotTimeListSchema>

export const ClusterAssociatedToScheduleSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })]),
    ),
    ScheduleAssociationState: Type.Optional(
      Type.Intersect([ScheduleStateSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'ClusterAssociatedToSchedule', description: '<p/>' },
)

export type ClusterAssociatedToSchedule = Static<typeof ClusterAssociatedToScheduleSchema>

export const AssociatedClusterListSchema = Type.Array(
  Type.Intersect([ClusterAssociatedToScheduleSchema, Type.Any()]),
  { ref: 'AssociatedClusterList' },
)

export type AssociatedClusterList = Static<typeof AssociatedClusterListSchema>

export const SnapshotScheduleSchema = Type.Object(
  {
    ScheduleDefinitions: Type.Optional(
      Type.Intersect([
        ScheduleDefinitionListSchema,
        Type.Any({ description: 'A list of ScheduleDefinitions.' }),
      ]),
    ),
    ScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the schedule.' }),
      ]),
    ),
    ScheduleDescription: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the schedule.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An optional set of tags describing the schedule.' }),
      ]),
    ),
    NextInvocations: Type.Optional(
      Type.Intersect([ScheduledSnapshotTimeListSchema, Type.Any({ description: '<p/>' })]),
    ),
    AssociatedClusterCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The number of clusters associated with the schedule.' }),
      ]),
    ),
    AssociatedClusters: Type.Optional(
      Type.Intersect([
        AssociatedClusterListSchema,
        Type.Any({
          description:
            'A list of clusters associated with the schedule. A maximum of 100 clusters is returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnapshotSchedule',
    description:
      'Describes a snapshot schedule. You can set a regular interval for creating snapshots of a cluster. You can also schedule snapshots for specific dates. ',
  },
)

export type SnapshotSchedule = Static<typeof SnapshotScheduleSchema>

export const SnapshotScheduleAlreadyExistsFaultSchema = Type.Any({
  ref: 'SnapshotScheduleAlreadyExistsFault',
})

export type SnapshotScheduleAlreadyExistsFault = Static<
  typeof SnapshotScheduleAlreadyExistsFaultSchema
>

export const SnapshotScheduleQuotaExceededFaultSchema = Type.Any({
  ref: 'SnapshotScheduleQuotaExceededFault',
})

export type SnapshotScheduleQuotaExceededFault = Static<
  typeof SnapshotScheduleQuotaExceededFaultSchema
>

export const ScheduleDefinitionTypeUnsupportedFaultSchema = Type.Any({
  ref: 'ScheduleDefinitionTypeUnsupportedFault',
})

export type ScheduleDefinitionTypeUnsupportedFault = Static<
  typeof ScheduleDefinitionTypeUnsupportedFaultSchema
>

export const ResourceNotFoundFaultSchema = Type.Any({ ref: 'ResourceNotFoundFault' })

export type ResourceNotFoundFault = Static<typeof ResourceNotFoundFaultSchema>

export const UsageLimitFeatureTypeSchema = Type.Union(
  [
    Type.Literal('spectrum'),
    Type.Literal('concurrency-scaling'),
    Type.Literal('cross-region-datasharing'),
  ],
  { ref: 'UsageLimitFeatureType' },
)

export type UsageLimitFeatureType = Static<typeof UsageLimitFeatureTypeSchema>

export const UsageLimitLimitTypeSchema = Type.Union(
  [Type.Literal('time'), Type.Literal('data-scanned')],
  { ref: 'UsageLimitLimitType' },
)

export type UsageLimitLimitType = Static<typeof UsageLimitLimitTypeSchema>

export const UsageLimitPeriodSchema = Type.Union(
  [Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')],
  { ref: 'UsageLimitPeriod' },
)

export type UsageLimitPeriod = Static<typeof UsageLimitPeriodSchema>

export const UsageLimitBreachActionSchema = Type.Union(
  [Type.Literal('log'), Type.Literal('emit-metric'), Type.Literal('disable')],
  { ref: 'UsageLimitBreachAction' },
)

export type UsageLimitBreachAction = Static<typeof UsageLimitBreachActionSchema>

export const UsageLimitSchema = Type.Object(
  {
    UsageLimitId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the usage limit.' }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the cluster with a usage limit.' }),
      ]),
    ),
    FeatureType: Type.Optional(
      Type.Intersect([
        UsageLimitFeatureTypeSchema,
        Type.Any({ description: 'The Amazon Redshift feature to which the limit applies.' }),
      ]),
    ),
    LimitType: Type.Optional(
      Type.Intersect([
        UsageLimitLimitTypeSchema,
        Type.Any({
          description:
            'The type of limit. Depending on the feature type, this can be based on a time duration or data size.',
        }),
      ]),
    ),
    Amount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB).',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        UsageLimitPeriodSchema,
        Type.Any({
          description:
            'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
        }),
      ]),
    ),
    BreachAction: Type.Optional(
      Type.Intersect([
        UsageLimitBreachActionSchema,
        Type.Any({
          description:
            '<p>The action that Amazon Redshift takes when the limit is reached. Possible values are: </p> <ul> <li> <p> <b>log</b> - To log an event in a system table. The default is log.</p> </li> <li> <p> <b>emit-metric</b> - To emit CloudWatch metrics.</p> </li> <li> <p> <b>disable</b> - To disable the feature until the next usage period begins.</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'UsageLimit', description: 'Describes a usage limit object for a cluster. ' },
)

export type UsageLimit = Static<typeof UsageLimitSchema>

export const UsageLimitAlreadyExistsFaultSchema = Type.Any({ ref: 'UsageLimitAlreadyExistsFault' })

export type UsageLimitAlreadyExistsFault = Static<typeof UsageLimitAlreadyExistsFaultSchema>

export const InvalidUsageLimitFaultSchema = Type.Any({ ref: 'InvalidUsageLimitFault' })

export type InvalidUsageLimitFault = Static<typeof InvalidUsageLimitFaultSchema>

export const DeleteAuthenticationProfileResultSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Optional(
      Type.Intersect([
        AuthenticationProfileNameStringSchema,
        Type.Any({ description: 'The name of the authentication profile that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteAuthenticationProfileResult' },
)

export type DeleteAuthenticationProfileResult = Static<
  typeof DeleteAuthenticationProfileResultSchema
>

export const AuthenticationProfileNotFoundFaultSchema = Type.Any({
  ref: 'AuthenticationProfileNotFoundFault',
})

export type AuthenticationProfileNotFoundFault = Static<
  typeof AuthenticationProfileNotFoundFaultSchema
>

export const DeleteClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'DeleteClusterResult' },
)

export type DeleteClusterResult = Static<typeof DeleteClusterResultSchema>

export const InvalidClusterParameterGroupStateFaultSchema = Type.Any({
  ref: 'InvalidClusterParameterGroupStateFault',
})

export type InvalidClusterParameterGroupStateFault = Static<
  typeof InvalidClusterParameterGroupStateFaultSchema
>

export const DeleteClusterSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'DeleteClusterSnapshotResult' },
)

export type DeleteClusterSnapshotResult = Static<typeof DeleteClusterSnapshotResultSchema>

export const InvalidClusterSubnetStateFaultSchema = Type.Any({
  ref: 'InvalidClusterSubnetStateFault',
})

export type InvalidClusterSubnetStateFault = Static<typeof InvalidClusterSubnetStateFaultSchema>

export const InvalidEndpointStateFaultSchema = Type.Any({ ref: 'InvalidEndpointStateFault' })

export type InvalidEndpointStateFault = Static<typeof InvalidEndpointStateFaultSchema>

export const EndpointNotFoundFaultSchema = Type.Any({ ref: 'EndpointNotFoundFault' })

export type EndpointNotFoundFault = Static<typeof EndpointNotFoundFaultSchema>

export const SubscriptionNotFoundFaultSchema = Type.Any({ ref: 'SubscriptionNotFoundFault' })

export type SubscriptionNotFoundFault = Static<typeof SubscriptionNotFoundFaultSchema>

export const InvalidSubscriptionStateFaultSchema = Type.Any({
  ref: 'InvalidSubscriptionStateFault',
})

export type InvalidSubscriptionStateFault = Static<typeof InvalidSubscriptionStateFaultSchema>

export const InvalidHsmClientCertificateStateFaultSchema = Type.Any({
  ref: 'InvalidHsmClientCertificateStateFault',
})

export type InvalidHsmClientCertificateStateFault = Static<
  typeof InvalidHsmClientCertificateStateFaultSchema
>

export const InvalidHsmConfigurationStateFaultSchema = Type.Any({
  ref: 'InvalidHsmConfigurationStateFault',
})

export type InvalidHsmConfigurationStateFault = Static<
  typeof InvalidHsmConfigurationStateFaultSchema
>

export const ScheduledActionNotFoundFaultSchema = Type.Any({ ref: 'ScheduledActionNotFoundFault' })

export type ScheduledActionNotFoundFault = Static<typeof ScheduledActionNotFoundFaultSchema>

export const InvalidSnapshotCopyGrantStateFaultSchema = Type.Any({
  ref: 'InvalidSnapshotCopyGrantStateFault',
})

export type InvalidSnapshotCopyGrantStateFault = Static<
  typeof InvalidSnapshotCopyGrantStateFaultSchema
>

export const SnapshotCopyGrantNotFoundFaultSchema = Type.Any({
  ref: 'SnapshotCopyGrantNotFoundFault',
})

export type SnapshotCopyGrantNotFoundFault = Static<typeof SnapshotCopyGrantNotFoundFaultSchema>

export const InvalidClusterSnapshotScheduleStateFaultSchema = Type.Any({
  ref: 'InvalidClusterSnapshotScheduleStateFault',
})

export type InvalidClusterSnapshotScheduleStateFault = Static<
  typeof InvalidClusterSnapshotScheduleStateFaultSchema
>

export const UsageLimitNotFoundFaultSchema = Type.Any({ ref: 'UsageLimitNotFoundFault' })

export type UsageLimitNotFoundFault = Static<typeof UsageLimitNotFoundFaultSchema>

export const AttributeValueTargetSchema = Type.Object(
  {
    AttributeValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the attribute.' })]),
    ),
  },
  { ref: 'AttributeValueTarget', description: 'Describes an attribute value.' },
)

export type AttributeValueTarget = Static<typeof AttributeValueTargetSchema>

export const AttributeValueListSchema = Type.Array(
  Type.Intersect([AttributeValueTargetSchema, Type.Any()]),
  { ref: 'AttributeValueList' },
)

export type AttributeValueList = Static<typeof AttributeValueListSchema>

export const AccountAttributeSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the attribute.' })]),
    ),
    AttributeValues: Type.Optional(
      Type.Intersect([
        AttributeValueListSchema,
        Type.Any({ description: 'A list of attribute values.' }),
      ]),
    ),
  },
  {
    ref: 'AccountAttribute',
    description: 'A name value pair that describes an aspect of an account. ',
  },
)

export type AccountAttribute = Static<typeof AccountAttributeSchema>

export const AttributeListSchema = Type.Array(
  Type.Intersect([AccountAttributeSchema, Type.Any()]),
  { ref: 'AttributeList' },
)

export type AttributeList = Static<typeof AttributeListSchema>

export const AccountAttributeListSchema = Type.Object(
  {
    AccountAttributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({ description: 'A list of attributes assigned to an account.' }),
      ]),
    ),
  },
  { ref: 'AccountAttributeList' },
)

export type AccountAttributeList = Static<typeof AccountAttributeListSchema>

export const AuthenticationProfileSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Optional(
      Type.Intersect([
        AuthenticationProfileNameStringSchema,
        Type.Any({ description: 'The name of the authentication profile.' }),
      ]),
    ),
    AuthenticationProfileContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
        }),
      ]),
    ),
  },
  { ref: 'AuthenticationProfile', description: 'Describes an authentication profile.' },
)

export type AuthenticationProfile = Static<typeof AuthenticationProfileSchema>

export const AuthenticationProfileListSchema = Type.Array(AuthenticationProfileSchema, {
  ref: 'AuthenticationProfileList',
})

export type AuthenticationProfileList = Static<typeof AuthenticationProfileListSchema>

export const DescribeAuthenticationProfilesResultSchema = Type.Object(
  {
    AuthenticationProfiles: Type.Optional(
      Type.Intersect([
        AuthenticationProfileListSchema,
        Type.Any({ description: 'The list of authentication profiles.' }),
      ]),
    ),
  },
  { ref: 'DescribeAuthenticationProfilesResult' },
)

export type DescribeAuthenticationProfilesResult = Static<
  typeof DescribeAuthenticationProfilesResultSchema
>

export const RevisionTargetSchema = Type.Object(
  {
    DatabaseRevision: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique string that identifies the version to update the cluster to. You can use this value in <a>ModifyClusterDbRevision</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string that describes the changes and features that will be applied to the cluster when it is updated to the corresponding <a>ClusterDbRevision</a>.',
        }),
      ]),
    ),
    DatabaseRevisionReleaseDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date on which the database revision was released.' }),
      ]),
    ),
  },
  { ref: 'RevisionTarget', description: 'Describes a <code>RevisionTarget</code>.' },
)

export type RevisionTarget = Static<typeof RevisionTargetSchema>

export const RevisionTargetsListSchema = Type.Array(
  Type.Intersect([RevisionTargetSchema, Type.Any()]),
  { ref: 'RevisionTargetsList' },
)

export type RevisionTargetsList = Static<typeof RevisionTargetsListSchema>

export const ClusterDbRevisionSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier of the cluster.' }),
      ]),
    ),
    CurrentDatabaseRevision: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A string representing the current cluster version.' }),
      ]),
    ),
    DatabaseRevisionReleaseDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date on which the database revision was released.' }),
      ]),
    ),
    RevisionTargets: Type.Optional(
      Type.Intersect([
        RevisionTargetsListSchema,
        Type.Any({
          description:
            'A list of <code>RevisionTarget</code> objects, where each object describes the database revision that a cluster can be updated to.',
        }),
      ]),
    ),
  },
  { ref: 'ClusterDbRevision', description: 'Describes a <code>ClusterDbRevision</code>.' },
)

export type ClusterDbRevision = Static<typeof ClusterDbRevisionSchema>

export const ClusterDbRevisionsListSchema = Type.Array(
  Type.Intersect([ClusterDbRevisionSchema, Type.Any()]),
  { ref: 'ClusterDbRevisionsList' },
)

export type ClusterDbRevisionsList = Static<typeof ClusterDbRevisionsListSchema>

export const ClusterDbRevisionsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string representing the starting point for the next set of revisions. If a value is returned in a response, you can retrieve the next set of revisions by providing the value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all revisions have already been returned.',
        }),
      ]),
    ),
    ClusterDbRevisions: Type.Optional(
      Type.Intersect([
        ClusterDbRevisionsListSchema,
        Type.Any({ description: 'A list of revisions.' }),
      ]),
    ),
  },
  { ref: 'ClusterDbRevisionsMessage' },
)

export type ClusterDbRevisionsMessage = Static<typeof ClusterDbRevisionsMessageSchema>

export const ParameterGroupListSchema = Type.Array(
  Type.Intersect([ClusterParameterGroupSchema, Type.Any()]),
  { ref: 'ParameterGroupList' },
)

export type ParameterGroupList = Static<typeof ParameterGroupListSchema>

export const ClusterParameterGroupsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ParameterGroups: Type.Optional(
      Type.Intersect([
        ParameterGroupListSchema,
        Type.Any({
          description:
            'A list of <a>ClusterParameterGroup</a> instances. Each instance describes one cluster parameter group. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterParameterGroupsMessage',
    description: 'Contains the output from the <a>DescribeClusterParameterGroups</a> action. ',
  },
)

export type ClusterParameterGroupsMessage = Static<typeof ClusterParameterGroupsMessageSchema>

export const ParameterApplyTypeSchema = Type.Union(
  [Type.Literal('static'), Type.Literal('dynamic')],
  { ref: 'ParameterApplyType' },
)

export type ParameterApplyType = Static<typeof ParameterApplyTypeSchema>

export const ParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the parameter.' })]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The source of the parameter value, such as "engine-default" or "user".',
        }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The data type of the parameter.' })]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The valid range of values for the parameter.' }),
      ]),
    ),
    ApplyType: Type.Optional(
      Type.Intersect([
        ParameterApplyTypeSchema,
        Type.Any({
          description:
            'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
        }),
      ]),
    ),
    IsModifiable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
        }),
      ]),
    ),
    MinimumEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The earliest engine version to which the parameter can apply.' }),
      ]),
    ),
  },
  { ref: 'Parameter', description: 'Describes a parameter in a cluster parameter group.' },
)

export type Parameter = Static<typeof ParameterSchema>

export const ParametersListSchema = Type.Array(Type.Intersect([ParameterSchema, Type.Any()]), {
  ref: 'ParametersList',
})

export type ParametersList = Static<typeof ParametersListSchema>

export const ClusterParameterGroupDetailsSchema = Type.Object(
  {
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({
          description:
            'A list of <a>Parameter</a> instances. Each instance lists the parameters of one cluster parameter group. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterParameterGroupDetails',
    description: 'Contains the output from the <a>DescribeClusterParameters</a> action. ',
  },
)

export type ClusterParameterGroupDetails = Static<typeof ClusterParameterGroupDetailsSchema>

export const ClusterSecurityGroupsSchema = Type.Array(
  Type.Intersect([ClusterSecurityGroupSchema, Type.Any()]),
  { ref: 'ClusterSecurityGroups' },
)

export type ClusterSecurityGroups = Static<typeof ClusterSecurityGroupsSchema>

export const ClusterSecurityGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ClusterSecurityGroups: Type.Optional(
      Type.Intersect([
        ClusterSecurityGroupsSchema,
        Type.Any({ description: 'A list of <a>ClusterSecurityGroup</a> instances. ' }),
      ]),
    ),
  },
  { ref: 'ClusterSecurityGroupMessage', description: '<p/>' },
)

export type ClusterSecurityGroupMessage = Static<typeof ClusterSecurityGroupMessageSchema>

export const SnapshotListSchema = Type.Array(Type.Intersect([SnapshotSchema, Type.Any()]), {
  ref: 'SnapshotList',
})

export type SnapshotList = Static<typeof SnapshotListSchema>

export const SnapshotMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    Snapshots: Type.Optional(
      Type.Intersect([
        SnapshotListSchema,
        Type.Any({ description: 'A list of <a>Snapshot</a> instances. ' }),
      ]),
    ),
  },
  {
    ref: 'SnapshotMessage',
    description: 'Contains the output from the <a>DescribeClusterSnapshots</a> action. ',
  },
)

export type SnapshotMessage = Static<typeof SnapshotMessageSchema>

export const SnapshotAttributeToSortBySchema = Type.Union(
  [Type.Literal('SOURCE_TYPE'), Type.Literal('TOTAL_SIZE'), Type.Literal('CREATE_TIME')],
  { ref: 'SnapshotAttributeToSortBy' },
)

export type SnapshotAttributeToSortBy = Static<typeof SnapshotAttributeToSortBySchema>

export const SortByOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortByOrder',
})

export type SortByOrder = Static<typeof SortByOrderSchema>

export const SnapshotSortingEntitySchema = Type.Object(
  {
    Attribute: Type.Intersect([
      SnapshotAttributeToSortBySchema,
      Type.Any({ description: 'The category for sorting the snapshots.' }),
    ]),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortByOrderSchema,
        Type.Any({ description: 'The order for listing the attributes.' }),
      ]),
    ),
  },
  { ref: 'SnapshotSortingEntity', description: 'Describes a sorting entity' },
)

export type SnapshotSortingEntity = Static<typeof SnapshotSortingEntitySchema>

export const ClusterSubnetGroupsSchema = Type.Array(
  Type.Intersect([ClusterSubnetGroupSchema, Type.Any()]),
  { ref: 'ClusterSubnetGroups' },
)

export type ClusterSubnetGroups = Static<typeof ClusterSubnetGroupsSchema>

export const ClusterSubnetGroupMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ClusterSubnetGroups: Type.Optional(
      Type.Intersect([
        ClusterSubnetGroupsSchema,
        Type.Any({ description: 'A list of <a>ClusterSubnetGroup</a> instances. ' }),
      ]),
    ),
  },
  {
    ref: 'ClusterSubnetGroupMessage',
    description: 'Contains the output from the <a>DescribeClusterSubnetGroups</a> action. ',
  },
)

export type ClusterSubnetGroupMessage = Static<typeof ClusterSubnetGroupMessageSchema>

export const SupportedOperationSchema = Type.Object(
  {
    OperationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A list of the supported operations.' }),
      ]),
    ),
  },
  {
    ref: 'SupportedOperation',
    description: 'Describes the operations that are allowed on a maintenance track.',
  },
)

export type SupportedOperation = Static<typeof SupportedOperationSchema>

export const SupportedOperationListSchema = Type.Array(
  Type.Intersect([SupportedOperationSchema, Type.Any()]),
  { ref: 'SupportedOperationList' },
)

export type SupportedOperationList = Static<typeof SupportedOperationListSchema>

export const UpdateTargetSchema = Type.Object(
  {
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the new maintenance track.' }),
      ]),
    ),
    DatabaseVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster version for the new maintenance track.' }),
      ]),
    ),
    SupportedOperations: Type.Optional(
      Type.Intersect([
        SupportedOperationListSchema,
        Type.Any({ description: 'A list of operations supported by the maintenance track.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateTarget',
    description: 'A maintenance track that you can switch the current track to.',
  },
)

export type UpdateTarget = Static<typeof UpdateTargetSchema>

export const EligibleTracksToUpdateListSchema = Type.Array(
  Type.Intersect([UpdateTargetSchema, Type.Any()]),
  { ref: 'EligibleTracksToUpdateList' },
)

export type EligibleTracksToUpdateList = Static<typeof EligibleTracksToUpdateListSchema>

export const MaintenanceTrackSchema = Type.Object(
  {
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the maintenance track. Possible values are <code>current</code> and <code>trailing</code>.',
        }),
      ]),
    ),
    DatabaseVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number for the cluster release.' }),
      ]),
    ),
    UpdateTargets: Type.Optional(
      Type.Intersect([
        EligibleTracksToUpdateListSchema,
        Type.Any({
          description:
            'An array of <a>UpdateTarget</a> objects to update with the maintenance track. ',
        }),
      ]),
    ),
  },
  {
    ref: 'MaintenanceTrack',
    description:
      'Defines a maintenance track that determines which Amazon Redshift version to apply during a maintenance window. If the value for <code>MaintenanceTrack</code> is <code>current</code>, the cluster is updated to the most recently certified maintenance release. If the value is <code>trailing</code>, the cluster is updated to the previously certified maintenance release. ',
  },
)

export type MaintenanceTrack = Static<typeof MaintenanceTrackSchema>

export const TrackListSchema = Type.Array(Type.Intersect([MaintenanceTrackSchema, Type.Any()]), {
  ref: 'TrackList',
})

export type TrackList = Static<typeof TrackListSchema>

export const TrackListMessageSchema = Type.Object(
  {
    MaintenanceTracks: Type.Optional(
      Type.Intersect([
        TrackListSchema,
        Type.Any({
          description:
            'A list of maintenance tracks output by the <code>DescribeClusterTracks</code> operation. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point to return a set of response tracklist records. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
      ]),
    ),
  },
  { ref: 'TrackListMessage' },
)

export type TrackListMessage = Static<typeof TrackListMessageSchema>

export const ClusterVersionSchema = Type.Object(
  {
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version number used by the cluster.' }),
      ]),
    ),
    ClusterParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster parameter group family for the cluster.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the cluster version.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterVersion',
    description:
      'Describes a cluster version, including the parameter group family and description of the version.',
  },
)

export type ClusterVersion = Static<typeof ClusterVersionSchema>

export const ClusterVersionListSchema = Type.Array(
  Type.Intersect([ClusterVersionSchema, Type.Any()]),
  { ref: 'ClusterVersionList' },
)

export type ClusterVersionList = Static<typeof ClusterVersionListSchema>

export const ClusterVersionsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ClusterVersions: Type.Optional(
      Type.Intersect([
        ClusterVersionListSchema,
        Type.Any({ description: 'A list of <code>Version</code> elements. ' }),
      ]),
    ),
  },
  {
    ref: 'ClusterVersionsMessage',
    description: 'Contains the output from the <a>DescribeClusterVersions</a> action. ',
  },
)

export type ClusterVersionsMessage = Static<typeof ClusterVersionsMessageSchema>

export const ClusterListSchema = Type.Array(Type.Intersect([ClusterSchema, Type.Any()]), {
  ref: 'ClusterList',
})

export type ClusterList = Static<typeof ClusterListSchema>

export const ClustersMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    Clusters: Type.Optional(
      Type.Intersect([
        ClusterListSchema,
        Type.Any({
          description:
            'A list of <code>Cluster</code> objects, where each object describes one cluster. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ClustersMessage',
    description: 'Contains the output from the <a>DescribeClusters</a> action. ',
  },
)

export type ClustersMessage = Static<typeof ClustersMessageSchema>

export const DataShareListSchema = Type.Array(DataShareSchema, { ref: 'DataShareList' })

export type DataShareList = Static<typeof DataShareListSchema>

export const DescribeDataSharesResultSchema = Type.Object(
  {
    DataShares: Type.Optional(
      Type.Intersect([
        DataShareListSchema,
        Type.Any({ description: 'The results returned from describing datashares.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesResult' },
)

export type DescribeDataSharesResult = Static<typeof DescribeDataSharesResultSchema>

export const DescribeDataSharesForConsumerResultSchema = Type.Object(
  {
    DataShares: Type.Optional(
      Type.Intersect([
        DataShareListSchema,
        Type.Any({ description: 'Shows the results of datashares available for consumers.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesForConsumerResult' },
)

export type DescribeDataSharesForConsumerResult = Static<
  typeof DescribeDataSharesForConsumerResultSchema
>

export const DescribeDataSharesForProducerResultSchema = Type.Object(
  {
    DataShares: Type.Optional(
      Type.Intersect([
        DataShareListSchema,
        Type.Any({ description: 'Shows the results of datashares available for producers.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesForProducerResult' },
)

export type DescribeDataSharesForProducerResult = Static<
  typeof DescribeDataSharesForProducerResultSchema
>

export const DefaultClusterParametersSchema = Type.Object(
  {
    ParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cluster parameter group family to which the engine default parameters apply.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({ description: 'The list of cluster default parameters.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultClusterParameters',
    description: 'Describes the default cluster parameters for a parameter group family.',
  },
)

export type DefaultClusterParameters = Static<typeof DefaultClusterParametersSchema>

export const DescribeDefaultClusterParametersResultSchema = Type.Object(
  { DefaultClusterParameters: Type.Optional(DefaultClusterParametersSchema) },
  { ref: 'DescribeDefaultClusterParametersResult' },
)

export type DescribeDefaultClusterParametersResult = Static<
  typeof DescribeDefaultClusterParametersResultSchema
>

export const EndpointAccessesSchema = Type.Array(EndpointAccessSchema, { ref: 'EndpointAccesses' })

export type EndpointAccesses = Static<typeof EndpointAccessesSchema>

export const EndpointAccessListSchema = Type.Object(
  {
    EndpointAccessList: Type.Optional(
      Type.Intersect([
        EndpointAccessesSchema,
        Type.Any({ description: 'The list of endpoints with access to the cluster.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'EndpointAccessList' },
)

export type EndpointAccessList = Static<typeof EndpointAccessListSchema>

export const EndpointAuthorizationsSchema = Type.Array(EndpointAuthorizationSchema, {
  ref: 'EndpointAuthorizations',
})

export type EndpointAuthorizations = Static<typeof EndpointAuthorizationsSchema>

export const EndpointAuthorizationListSchema = Type.Object(
  {
    EndpointAuthorizationList: Type.Optional(
      Type.Intersect([
        EndpointAuthorizationsSchema,
        Type.Any({ description: 'The authorizations to an endpoint.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'EndpointAuthorizationList' },
)

export type EndpointAuthorizationList = Static<typeof EndpointAuthorizationListSchema>

export const EventInfoMapSchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of an Amazon Redshift event.' }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'The category of an Amazon Redshift event.' }),
      ]),
    ),
    EventDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of an Amazon Redshift event.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>' }),
      ]),
    ),
  },
  { ref: 'EventInfoMap', description: 'Describes event information.' },
)

export type EventInfoMap = Static<typeof EventInfoMapSchema>

export const EventInfoMapListSchema = Type.Array(Type.Intersect([EventInfoMapSchema, Type.Any()]), {
  ref: 'EventInfoMapList',
})

export type EventInfoMapList = Static<typeof EventInfoMapListSchema>

export const EventCategoriesMapSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The source type, such as cluster or cluster-snapshot, that the returned categories belong to.',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventInfoMapListSchema,
        Type.Any({ description: 'The events in the event category.' }),
      ]),
    ),
  },
  { ref: 'EventCategoriesMap', description: 'Describes event categories.' },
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
        Type.Any({ description: 'A list of event categories descriptions.' }),
      ]),
    ),
  },
  { ref: 'EventCategoriesMessage', description: '<p/>' },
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
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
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
  { ref: 'EventSubscriptionsMessage', description: '<p/>' },
)

export type EventSubscriptionsMessage = Static<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = Type.Union(
  [
    Type.Literal('cluster'),
    Type.Literal('cluster-parameter-group'),
    Type.Literal('cluster-security-group'),
    Type.Literal('cluster-snapshot'),
    Type.Literal('scheduled-action'),
  ],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const EventSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the source of the event.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({ description: 'The source type for this event.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The text of this event.' })]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            '<p>A list of the event categories.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: '<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>' }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([TStampSchema, Type.Any({ description: 'The date and time of the event.' })]),
    ),
    EventId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of the event.' })]),
    ),
  },
  { ref: 'Event', description: 'Describes an event.' },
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
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'A list of <code>Event</code> instances. ' }),
      ]),
    ),
  },
  { ref: 'EventsMessage', description: '<p/>' },
)

export type EventsMessage = Static<typeof EventsMessageSchema>

export const HsmClientCertificateListSchema = Type.Array(
  Type.Intersect([HsmClientCertificateSchema, Type.Any()]),
  { ref: 'HsmClientCertificateList' },
)

export type HsmClientCertificateList = Static<typeof HsmClientCertificateListSchema>

export const HsmClientCertificateMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    HsmClientCertificates: Type.Optional(
      Type.Intersect([
        HsmClientCertificateListSchema,
        Type.Any({
          description:
            'A list of the identifiers for one or more HSM client certificates used by Amazon Redshift clusters to store and retrieve database encryption keys in an HSM.',
        }),
      ]),
    ),
  },
  { ref: 'HsmClientCertificateMessage', description: '<p/>' },
)

export type HsmClientCertificateMessage = Static<typeof HsmClientCertificateMessageSchema>

export const HsmConfigurationListSchema = Type.Array(
  Type.Intersect([HsmConfigurationSchema, Type.Any()]),
  { ref: 'HsmConfigurationList' },
)

export type HsmConfigurationList = Static<typeof HsmConfigurationListSchema>

export const HsmConfigurationMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    HsmConfigurations: Type.Optional(
      Type.Intersect([
        HsmConfigurationListSchema,
        Type.Any({ description: 'A list of <code>HsmConfiguration</code> objects.' }),
      ]),
    ),
  },
  { ref: 'HsmConfigurationMessage', description: '<p/>' },
)

export type HsmConfigurationMessage = Static<typeof HsmConfigurationMessageSchema>

export const LogDestinationTypeSchema = Type.Union(
  [Type.Literal('s3'), Type.Literal('cloudwatch')],
  { ref: 'LogDestinationType' },
)

export type LogDestinationType = Static<typeof LogDestinationTypeSchema>

export const LogTypeListSchema = Type.Array(StringSchema, { ref: 'LogTypeList' })

export type LogTypeList = Static<typeof LogTypeListSchema>

export const LoggingStatusSchema = Type.Object(
  {
    LoggingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' <code>true</code> if logging is on, <code>false</code> if logging is off.',
        }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the S3 bucket where the log files are stored.' }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The prefix applied to the log file names.' }),
      ]),
    ),
    LastSuccessfulDeliveryTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The last time that logs were delivered.' }),
      ]),
    ),
    LastFailureTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The last time when logs failed to be delivered.' }),
      ]),
    ),
    LastFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message indicating that logs failed to be delivered.' }),
      ]),
    ),
    LogDestinationType: Type.Optional(
      Type.Intersect([
        LogDestinationTypeSchema,
        Type.Any({
          description:
            'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
        }),
      ]),
    ),
    LogExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
        }),
      ]),
    ),
  },
  { ref: 'LoggingStatus', description: 'Describes the status of logging for a cluster.' },
)

export type LoggingStatus = Static<typeof LoggingStatusSchema>

export const ModeSchema = Type.Union([Type.Literal('standard'), Type.Literal('high-performance')], {
  ref: 'Mode',
})

export type Mode = Static<typeof ModeSchema>

export const NodeConfigurationOptionSchema = Type.Object(
  {
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type, such as, "ds2.8xlarge".' }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of nodes.' })]),
    ),
    EstimatedDiskUtilizationPercent: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({ description: 'The estimated disk utilizaton percentage.' }),
      ]),
    ),
    Mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({ description: 'The category of the node configuration recommendation.' }),
      ]),
    ),
  },
  { ref: 'NodeConfigurationOption', description: 'A list of node configurations.' },
)

export type NodeConfigurationOption = Static<typeof NodeConfigurationOptionSchema>

export const NodeConfigurationOptionListSchema = Type.Array(
  Type.Intersect([NodeConfigurationOptionSchema, Type.Any()]),
  { ref: 'NodeConfigurationOptionList' },
)

export type NodeConfigurationOptionList = Static<typeof NodeConfigurationOptionListSchema>

export const NodeConfigurationOptionsMessageSchema = Type.Object(
  {
    NodeConfigurationOptionList: Type.Optional(
      Type.Intersect([
        NodeConfigurationOptionListSchema,
        Type.Any({ description: 'A list of valid node configurations.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
  },
  { ref: 'NodeConfigurationOptionsMessage' },
)

export type NodeConfigurationOptionsMessage = Static<typeof NodeConfigurationOptionsMessageSchema>

export const NodeConfigurationOptionsFilterNameSchema = Type.Union(
  [
    Type.Literal('NodeType'),
    Type.Literal('NumberOfNodes'),
    Type.Literal('EstimatedDiskUtilizationPercent'),
    Type.Literal('Mode'),
  ],
  { ref: 'NodeConfigurationOptionsFilterName' },
)

export type NodeConfigurationOptionsFilterName = Static<
  typeof NodeConfigurationOptionsFilterNameSchema
>

export const OperatorTypeSchema = Type.Union(
  [
    Type.Literal('eq'),
    Type.Literal('lt'),
    Type.Literal('gt'),
    Type.Literal('le'),
    Type.Literal('ge'),
    Type.Literal('in'),
    Type.Literal('between'),
  ],
  { ref: 'OperatorType' },
)

export type OperatorType = Static<typeof OperatorTypeSchema>

export const ValueStringListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'ValueStringList',
})

export type ValueStringList = Static<typeof ValueStringListSchema>

export const NodeConfigurationOptionsFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NodeConfigurationOptionsFilterNameSchema,
        Type.Any({ description: 'The name of the element to filter.' }),
      ]),
    ),
    Operator: Type.Optional(
      Type.Intersect([
        OperatorTypeSchema,
        Type.Any({
          description:
            "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({
          description:
            'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeConfigurationOptionsFilter',
    description: 'A set of elements to filter the returned node configurations.',
  },
)

export type NodeConfigurationOptionsFilter = Static<typeof NodeConfigurationOptionsFilterSchema>

export const AccessToSnapshotDeniedFaultSchema = Type.Any({ ref: 'AccessToSnapshotDeniedFault' })

export type AccessToSnapshotDeniedFault = Static<typeof AccessToSnapshotDeniedFaultSchema>

export const AvailabilityZoneListSchema = Type.Array(
  Type.Intersect([AvailabilityZoneSchema, Type.Any()]),
  { ref: 'AvailabilityZoneList' },
)

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const OrderableClusterOptionSchema = Type.Object(
  {
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the orderable cluster.' }),
      ]),
    ),
    ClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster type, for example <code>multi-node</code>. ' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type for the orderable cluster.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({ description: 'A list of availability zones for the orderable cluster.' }),
      ]),
    ),
  },
  { ref: 'OrderableClusterOption', description: 'Describes an orderable cluster option.' },
)

export type OrderableClusterOption = Static<typeof OrderableClusterOptionSchema>

export const OrderableClusterOptionsListSchema = Type.Array(
  Type.Intersect([OrderableClusterOptionSchema, Type.Any()]),
  { ref: 'OrderableClusterOptionsList' },
)

export type OrderableClusterOptionsList = Static<typeof OrderableClusterOptionsListSchema>

export const OrderableClusterOptionsMessageSchema = Type.Object(
  {
    OrderableClusterOptions: Type.Optional(
      Type.Intersect([
        OrderableClusterOptionsListSchema,
        Type.Any({
          description:
            'An <code>OrderableClusterOption</code> structure containing information about orderable options for the cluster.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OrderableClusterOptionsMessage',
    description: 'Contains the output from the <a>DescribeOrderableClusterOptions</a> action. ',
  },
)

export type OrderableClusterOptionsMessage = Static<typeof OrderableClusterOptionsMessageSchema>

export const PartnerIntegrationStatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Inactive'),
    Type.Literal('RuntimeFailure'),
    Type.Literal('ConnectionFailure'),
  ],
  { ref: 'PartnerIntegrationStatus' },
)

export type PartnerIntegrationStatus = Static<typeof PartnerIntegrationStatusSchema>

export const PartnerIntegrationStatusMessageSchema = Type.String({
  ref: 'PartnerIntegrationStatusMessage',
  pattern: '^[\\x20-\\x7E]+$',
  maxLength: 262144,
})

export type PartnerIntegrationStatusMessage = Static<typeof PartnerIntegrationStatusMessageSchema>

export const PartnerIntegrationInfoSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationDatabaseNameSchema,
        Type.Any({ description: 'The name of the database that receives data from a partner.' }),
      ]),
    ),
    PartnerName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationPartnerNameSchema,
        Type.Any({ description: 'The name of the partner.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PartnerIntegrationStatusSchema,
        Type.Any({ description: 'The partner integration status.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        PartnerIntegrationStatusMessageSchema,
        Type.Any({ description: 'The status message provided by the partner.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date (UTC) that the partner integration was created.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date (UTC) that the partner integration status was last updated by the partner.',
        }),
      ]),
    ),
  },
  { ref: 'PartnerIntegrationInfo', description: 'Describes a partner integration.' },
)

export type PartnerIntegrationInfo = Static<typeof PartnerIntegrationInfoSchema>

export const PartnerIntegrationInfoListSchema = Type.Array(
  Type.Intersect([PartnerIntegrationInfoSchema, Type.Any()]),
  { ref: 'PartnerIntegrationInfoList' },
)

export type PartnerIntegrationInfoList = Static<typeof PartnerIntegrationInfoListSchema>

export const DescribePartnersOutputMessageSchema = Type.Object(
  {
    PartnerIntegrationInfoList: Type.Optional(
      Type.Intersect([
        PartnerIntegrationInfoListSchema,
        Type.Any({ description: 'A list of partner integrations.' }),
      ]),
    ),
  },
  { ref: 'DescribePartnersOutputMessage' },
)

export type DescribePartnersOutputMessage = Static<typeof DescribePartnersOutputMessageSchema>

export const ReservedNodeExchangeStatusListSchema = Type.Array(
  Type.Intersect([ReservedNodeExchangeStatusSchema, Type.Any()]),
  { ref: 'ReservedNodeExchangeStatusList' },
)

export type ReservedNodeExchangeStatusList = Static<typeof ReservedNodeExchangeStatusListSchema>

export const DescribeReservedNodeExchangeStatusOutputMessageSchema = Type.Object(
  {
    ReservedNodeExchangeStatusDetails: Type.Optional(
      Type.Intersect([
        ReservedNodeExchangeStatusListSchema,
        Type.Any({
          description:
            'The details of the reserved-node exchange request, including the status, request time, source reserved-node identifier, and additional details.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReservedNodeExchangeStatusOutputMessage' },
)

export type DescribeReservedNodeExchangeStatusOutputMessage = Static<
  typeof DescribeReservedNodeExchangeStatusOutputMessageSchema
>

export const ReservedNodeExchangeNotFoundFaultSchema = Type.Any({
  ref: 'ReservedNodeExchangeNotFoundFault',
})

export type ReservedNodeExchangeNotFoundFault = Static<
  typeof ReservedNodeExchangeNotFoundFaultSchema
>

export const ReservedNodeOfferingSchema = Type.Object(
  {
    ReservedNodeOfferingId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The offering identifier.' })]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The node type offered by the reserved node offering.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The duration, in seconds, for which the offering will reserve the node.',
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The upfront fixed charge you will pay to purchase the specific reserved node offering.',
        }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The rate you are charged for each hour the cluster that is using the offering is running.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The currency code for the compute nodes offering.' }),
      ]),
    ),
    OfferingType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
        }),
      ]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({
          description:
            'The charge to your account regardless of whether you are creating any clusters using the node offering. Recurring charges are only in effect for heavy-utilization reserved nodes.',
        }),
      ]),
    ),
    ReservedNodeOfferingType: Type.Optional(
      Type.Intersect([ReservedNodeOfferingTypeSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'ReservedNodeOffering', description: 'Describes a reserved node offering.' },
)

export type ReservedNodeOffering = Static<typeof ReservedNodeOfferingSchema>

export const ReservedNodeOfferingListSchema = Type.Array(
  Type.Intersect([ReservedNodeOfferingSchema, Type.Any()]),
  { ref: 'ReservedNodeOfferingList' },
)

export type ReservedNodeOfferingList = Static<typeof ReservedNodeOfferingListSchema>

export const ReservedNodeOfferingsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ReservedNodeOfferings: Type.Optional(
      Type.Intersect([
        ReservedNodeOfferingListSchema,
        Type.Any({ description: 'A list of <code>ReservedNodeOffering</code> objects.' }),
      ]),
    ),
  },
  { ref: 'ReservedNodeOfferingsMessage', description: '<p/>' },
)

export type ReservedNodeOfferingsMessage = Static<typeof ReservedNodeOfferingsMessageSchema>

export const ReservedNodeListSchema = Type.Array(Type.Intersect([ReservedNodeSchema, Type.Any()]), {
  ref: 'ReservedNodeList',
})

export type ReservedNodeList = Static<typeof ReservedNodeListSchema>

export const ReservedNodesMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    ReservedNodes: Type.Optional(
      Type.Intersect([
        ReservedNodeListSchema,
        Type.Any({ description: 'The list of <code>ReservedNode</code> objects.' }),
      ]),
    ),
  },
  { ref: 'ReservedNodesMessage', description: '<p/>' },
)

export type ReservedNodesMessage = Static<typeof ReservedNodesMessageSchema>

export const ScheduledActionListSchema = Type.Array(
  Type.Intersect([ScheduledActionSchema, Type.Any()]),
  { ref: 'ScheduledActionList' },
)

export type ScheduledActionList = Static<typeof ScheduledActionListSchema>

export const ScheduledActionsMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    ScheduledActions: Type.Optional(
      Type.Intersect([
        ScheduledActionListSchema,
        Type.Any({ description: 'List of retrieved scheduled actions. ' }),
      ]),
    ),
  },
  { ref: 'ScheduledActionsMessage' },
)

export type ScheduledActionsMessage = Static<typeof ScheduledActionsMessageSchema>

export const ScheduledActionFilterNameSchema = Type.Union(
  [Type.Literal('cluster-identifier'), Type.Literal('iam-role')],
  { ref: 'ScheduledActionFilterName' },
)

export type ScheduledActionFilterName = Static<typeof ScheduledActionFilterNameSchema>

export const ScheduledActionFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ScheduledActionFilterNameSchema,
      Type.Any({ description: 'The type of element to filter. ' }),
    ]),
    Values: Type.Intersect([
      ValueStringListSchema,
      Type.Any({
        description:
          'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
      }),
    ]),
  },
  {
    ref: 'ScheduledActionFilter',
    description: 'A set of elements to filter the returned scheduled actions. ',
  },
)

export type ScheduledActionFilter = Static<typeof ScheduledActionFilterSchema>

export const SnapshotCopyGrantListSchema = Type.Array(
  Type.Intersect([SnapshotCopyGrantSchema, Type.Any()]),
  { ref: 'SnapshotCopyGrantList' },
)

export type SnapshotCopyGrantList = Static<typeof SnapshotCopyGrantListSchema>

export const SnapshotCopyGrantMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
        }),
      ]),
    ),
    SnapshotCopyGrants: Type.Optional(
      Type.Intersect([
        SnapshotCopyGrantListSchema,
        Type.Any({ description: 'The list of <code>SnapshotCopyGrant</code> objects.' }),
      ]),
    ),
  },
  { ref: 'SnapshotCopyGrantMessage', description: '<p/>' },
)

export type SnapshotCopyGrantMessage = Static<typeof SnapshotCopyGrantMessageSchema>

export const SnapshotScheduleListSchema = Type.Array(
  Type.Intersect([SnapshotScheduleSchema, Type.Any()]),
  { ref: 'SnapshotScheduleList' },
)

export type SnapshotScheduleList = Static<typeof SnapshotScheduleListSchema>

export const DescribeSnapshotSchedulesOutputMessageSchema = Type.Object(
  {
    SnapshotSchedules: Type.Optional(
      Type.Intersect([
        SnapshotScheduleListSchema,
        Type.Any({ description: 'A list of SnapshotSchedules.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSnapshotSchedulesOutputMessage' },
)

export type DescribeSnapshotSchedulesOutputMessage = Static<
  typeof DescribeSnapshotSchedulesOutputMessageSchema
>

export const CustomerStorageMessageSchema = Type.Object(
  {
    TotalBackupSizeInMegaBytes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The total amount of storage currently used for snapshots.' }),
      ]),
    ),
    TotalProvisionedStorageInMegaBytes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The total amount of storage currently provisioned.' }),
      ]),
    ),
  },
  { ref: 'CustomerStorageMessage' },
)

export type CustomerStorageMessage = Static<typeof CustomerStorageMessageSchema>

export const TableRestoreStatusTypeSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'TableRestoreStatusType' },
)

export type TableRestoreStatusType = Static<typeof TableRestoreStatusTypeSchema>

export const TableRestoreStatusSchema = Type.Object(
  {
    TableRestoreRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the table restore request.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TableRestoreStatusTypeSchema,
        Type.Any({
          description:
            '<p>A value that describes the current state of the table restore request.</p> <p>Valid Values: <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code> </p>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the status of the table restore request. Status values include <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code>.',
        }),
      ]),
    ),
    RequestTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time that the table restore request was made, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    ProgressInMegaBytes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description: 'The amount of data restored to the new table so far, in megabytes (MB).',
        }),
      ]),
    ),
    TotalDataInMegaBytes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description: 'The total amount of data to restore to the new table, in megabytes (MB).',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the Amazon Redshift cluster that the table is being restored to.',
        }),
      ]),
    ),
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the snapshot that the table is being restored from.',
        }),
      ]),
    ),
    SourceDatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source database that contains the table being restored.',
        }),
      ]),
    ),
    SourceSchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source schema that contains the table being restored.',
        }),
      ]),
    ),
    SourceTableName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the source table being restored.' }),
      ]),
    ),
    TargetDatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the database to restore the table to.' }),
      ]),
    ),
    TargetSchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the schema to restore the table to.' }),
      ]),
    ),
    NewTableName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the table to create as a result of the table restore request.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableRestoreStatus',
    description: 'Describes the status of a <a>RestoreTableFromClusterSnapshot</a> operation.',
  },
)

export type TableRestoreStatus = Static<typeof TableRestoreStatusSchema>

export const TableRestoreStatusListSchema = Type.Array(
  Type.Intersect([TableRestoreStatusSchema, Type.Any()]),
  { ref: 'TableRestoreStatusList' },
)

export type TableRestoreStatusList = Static<typeof TableRestoreStatusListSchema>

export const TableRestoreStatusMessageSchema = Type.Object(
  {
    TableRestoreStatusDetails: Type.Optional(
      Type.Intersect([
        TableRestoreStatusListSchema,
        Type.Any({
          description: 'A list of status details for one or more table restore requests.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token that can be used in a subsequent <a>DescribeTableRestoreStatus</a> request.',
        }),
      ]),
    ),
  },
  { ref: 'TableRestoreStatusMessage', description: '<p/>' },
)

export type TableRestoreStatusMessage = Static<typeof TableRestoreStatusMessageSchema>

export const TableRestoreNotFoundFaultSchema = Type.Any({ ref: 'TableRestoreNotFoundFault' })

export type TableRestoreNotFoundFault = Static<typeof TableRestoreNotFoundFaultSchema>

export const TaggedResourceSchema = Type.Object(
  {
    Tag: Type.Optional(
      Type.Intersect([TagSchema, Type.Any({ description: 'The tag for the resource.' })]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) with which the tag is associated, for example: <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of resource with which the tag is associated. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Constructing an Amazon Redshift Amazon Resource Name (ARN)</a> in the Amazon Redshift Cluster Management Guide. </p>',
        }),
      ]),
    ),
  },
  { ref: 'TaggedResource', description: 'A tag and its associated resource.' },
)

export type TaggedResource = Static<typeof TaggedResourceSchema>

export const TaggedResourceListSchema = Type.Array(
  Type.Intersect([TaggedResourceSchema, Type.Any()]),
  { ref: 'TaggedResourceList' },
)

export type TaggedResourceList = Static<typeof TaggedResourceListSchema>

export const TaggedResourceListMessageSchema = Type.Object(
  {
    TaggedResources: Type.Optional(
      Type.Intersect([
        TaggedResourceListSchema,
        Type.Any({ description: 'A list of tags with their associated resources.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
  },
  { ref: 'TaggedResourceListMessage', description: '<p/>' },
)

export type TaggedResourceListMessage = Static<typeof TaggedResourceListMessageSchema>

export const UsageLimitsSchema = Type.Array(UsageLimitSchema, { ref: 'UsageLimits' })

export type UsageLimits = Static<typeof UsageLimitsSchema>

export const UsageLimitListSchema = Type.Object(
  {
    UsageLimits: Type.Optional(
      Type.Intersect([
        UsageLimitsSchema,
        Type.Any({
          description: 'Contains the output from the <a>DescribeUsageLimits</a> action. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
  },
  { ref: 'UsageLimitList' },
)

export type UsageLimitList = Static<typeof UsageLimitListSchema>

export const DisableSnapshotCopyResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'DisableSnapshotCopyResult' },
)

export type DisableSnapshotCopyResult = Static<typeof DisableSnapshotCopyResultSchema>

export const SnapshotCopyAlreadyDisabledFaultSchema = Type.Any({
  ref: 'SnapshotCopyAlreadyDisabledFault',
})

export type SnapshotCopyAlreadyDisabledFault = Static<typeof SnapshotCopyAlreadyDisabledFaultSchema>

export const BucketNotFoundFaultSchema = Type.Any({ ref: 'BucketNotFoundFault' })

export type BucketNotFoundFault = Static<typeof BucketNotFoundFaultSchema>

export const InsufficientS3BucketPolicyFaultSchema = Type.Any({
  ref: 'InsufficientS3BucketPolicyFault',
})

export type InsufficientS3BucketPolicyFault = Static<typeof InsufficientS3BucketPolicyFaultSchema>

export const InvalidS3KeyPrefixFaultSchema = Type.Any({ ref: 'InvalidS3KeyPrefixFault' })

export type InvalidS3KeyPrefixFault = Static<typeof InvalidS3KeyPrefixFaultSchema>

export const InvalidS3BucketNameFaultSchema = Type.Any({ ref: 'InvalidS3BucketNameFault' })

export type InvalidS3BucketNameFault = Static<typeof InvalidS3BucketNameFaultSchema>

export const EnableSnapshotCopyResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'EnableSnapshotCopyResult' },
)

export type EnableSnapshotCopyResult = Static<typeof EnableSnapshotCopyResultSchema>

export const IncompatibleOrderableOptionsSchema = Type.Any({ ref: 'IncompatibleOrderableOptions' })

export type IncompatibleOrderableOptions = Static<typeof IncompatibleOrderableOptionsSchema>

export const CopyToRegionDisabledFaultSchema = Type.Any({ ref: 'CopyToRegionDisabledFault' })

export type CopyToRegionDisabledFault = Static<typeof CopyToRegionDisabledFaultSchema>

export const SnapshotCopyAlreadyEnabledFaultSchema = Type.Any({
  ref: 'SnapshotCopyAlreadyEnabledFault',
})

export type SnapshotCopyAlreadyEnabledFault = Static<typeof SnapshotCopyAlreadyEnabledFaultSchema>

export const UnknownSnapshotCopyRegionFaultSchema = Type.Any({
  ref: 'UnknownSnapshotCopyRegionFault',
})

export type UnknownSnapshotCopyRegionFault = Static<typeof UnknownSnapshotCopyRegionFaultSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const ClusterCredentialsSchema = Type.Object(
  {
    DbUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A database user name that is authorized to log on to the database <code>DbName</code> using the password <code>DbPassword</code>. If the specified DbUser exists in the database, the new user name has the same database permissions as the the user named in DbUser. By default, the user is added to PUBLIC. If the <code>DbGroups</code> parameter is specifed, <code>DbUser</code> is added to the listed groups for any sessions created using these credentials.',
        }),
      ]),
    ),
    DbPassword: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'A temporary password that authorizes the user name returned by <code>DbUser</code> to log on to the database <code>DbName</code>. ',
        }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'The date and time the password in <code>DbPassword</code> expires.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterCredentials',
    description:
      'Temporary credentials with authorization to log on to an Amazon Redshift database. ',
  },
)

export type ClusterCredentials = Static<typeof ClusterCredentialsSchema>

export const ClusterExtendedCredentialsSchema = Type.Object(
  {
    DbUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A database user name that you provide when you connect to a database. The database user is mapped 1:1 to the source IAM identity. ',
        }),
      ]),
    ),
    DbPassword: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: 'A temporary password that you provide when you connect to a database.',
        }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time (UTC) when the temporary password expires. After this timestamp, a log in with the temporary password fails.',
        }),
      ]),
    ),
    NextRefreshTime: Type.Optional(
      Type.Intersect([TStampSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ClusterExtendedCredentials' },
)

export type ClusterExtendedCredentials = Static<typeof ClusterExtendedCredentialsSchema>

export const ReservedNodeConfigurationOptionSchema = Type.Object(
  {
    SourceReservedNode: Type.Optional(ReservedNodeSchema),
    TargetReservedNodeCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The target reserved-node count.' })]),
    ),
    TargetReservedNodeOffering: Type.Optional(ReservedNodeOfferingSchema),
  },
  {
    ref: 'ReservedNodeConfigurationOption',
    description:
      "Details for a reserved-node exchange. Examples include the node type for a reserved node, the price for a node, the node's state, and other details.",
  },
)

export type ReservedNodeConfigurationOption = Static<typeof ReservedNodeConfigurationOptionSchema>

export const ReservedNodeConfigurationOptionListSchema = Type.Array(
  Type.Intersect([ReservedNodeConfigurationOptionSchema, Type.Any()]),
  { ref: 'ReservedNodeConfigurationOptionList' },
)

export type ReservedNodeConfigurationOptionList = Static<
  typeof ReservedNodeConfigurationOptionListSchema
>

export const GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request.',
        }),
      ]),
    ),
    ReservedNodeConfigurationOptionList: Type.Optional(
      Type.Intersect([
        ReservedNodeConfigurationOptionListSchema,
        Type.Any({
          description:
            'the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node. Details include the node type, the price, the node count, and the offering type.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservedNodeExchangeConfigurationOptionsOutputMessage' },
)

export type GetReservedNodeExchangeConfigurationOptionsOutputMessage = Static<
  typeof GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema
>

export const GetReservedNodeExchangeOfferingsOutputMessageSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>GetReservedNodeExchangeOfferings</code> request exceed the value specified in MaxRecords, Amazon Redshift returns a value in the marker field of the response. You can retrieve the next set of response records by providing the returned marker value in the marker parameter and retrying the request. ',
        }),
      ]),
    ),
    ReservedNodeOfferings: Type.Optional(
      Type.Intersect([
        ReservedNodeOfferingListSchema,
        Type.Any({ description: 'Returns an array of <a>ReservedNodeOffering</a> objects.' }),
      ]),
    ),
  },
  { ref: 'GetReservedNodeExchangeOfferingsOutputMessage' },
)

export type GetReservedNodeExchangeOfferingsOutputMessage = Static<
  typeof GetReservedNodeExchangeOfferingsOutputMessageSchema
>

export const ModifyAquaOutputMessageSchema = Type.Object(
  {
    AquaConfiguration: Type.Optional(
      Type.Intersect([
        AquaConfigurationSchema,
        Type.Any({
          description:
            'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyAquaOutputMessage' },
)

export type ModifyAquaOutputMessage = Static<typeof ModifyAquaOutputMessageSchema>

export const ModifyAuthenticationProfileResultSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Optional(
      Type.Intersect([
        AuthenticationProfileNameStringSchema,
        Type.Any({ description: 'The name of the authentication profile that was replaced.' }),
      ]),
    ),
    AuthenticationProfileContent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The updated content of the authentication profile in JSON format.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyAuthenticationProfileResult' },
)

export type ModifyAuthenticationProfileResult = Static<
  typeof ModifyAuthenticationProfileResultSchema
>

export const ModifyClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifyClusterResult' },
)

export type ModifyClusterResult = Static<typeof ModifyClusterResultSchema>

export const UnsupportedOptionFaultSchema = Type.Any({ ref: 'UnsupportedOptionFault' })

export type UnsupportedOptionFault = Static<typeof UnsupportedOptionFaultSchema>

export const TableLimitExceededFaultSchema = Type.Any({ ref: 'TableLimitExceededFault' })

export type TableLimitExceededFault = Static<typeof TableLimitExceededFaultSchema>

export const ModifyClusterDbRevisionResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifyClusterDbRevisionResult' },
)

export type ModifyClusterDbRevisionResult = Static<typeof ModifyClusterDbRevisionResultSchema>

export const ClusterOnLatestRevisionFaultSchema = Type.Any({ ref: 'ClusterOnLatestRevisionFault' })

export type ClusterOnLatestRevisionFault = Static<typeof ClusterOnLatestRevisionFaultSchema>

export const ModifyClusterIamRolesResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifyClusterIamRolesResult' },
)

export type ModifyClusterIamRolesResult = Static<typeof ModifyClusterIamRolesResultSchema>

export const ModifyClusterMaintenanceResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifyClusterMaintenanceResult' },
)

export type ModifyClusterMaintenanceResult = Static<typeof ModifyClusterMaintenanceResultSchema>

export const ClusterParameterGroupNameMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the cluster parameter group.' }),
      ]),
    ),
    ParameterGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the parameter group. For example, if you made a change to a parameter group name-value pair, then the change could be pending a reboot of an associated cluster.',
        }),
      ]),
    ),
  },
  { ref: 'ClusterParameterGroupNameMessage', description: '<p/>' },
)

export type ClusterParameterGroupNameMessage = Static<typeof ClusterParameterGroupNameMessageSchema>

export const ModifyClusterSnapshotResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'ModifyClusterSnapshotResult' },
)

export type ModifyClusterSnapshotResult = Static<typeof ModifyClusterSnapshotResultSchema>

export const ModifyClusterSubnetGroupResultSchema = Type.Object(
  { ClusterSubnetGroup: Type.Optional(ClusterSubnetGroupSchema) },
  { ref: 'ModifyClusterSubnetGroupResult' },
)

export type ModifyClusterSubnetGroupResult = Static<typeof ModifyClusterSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = Type.Any({ ref: 'SubnetAlreadyInUse' })

export type SubnetAlreadyInUse = Static<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = Type.Object(
  { EventSubscription: Type.Optional(EventSubscriptionSchema) },
  { ref: 'ModifyEventSubscriptionResult' },
)

export type ModifyEventSubscriptionResult = Static<typeof ModifyEventSubscriptionResultSchema>

export const ModifySnapshotCopyRetentionPeriodResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifySnapshotCopyRetentionPeriodResult' },
)

export type ModifySnapshotCopyRetentionPeriodResult = Static<
  typeof ModifySnapshotCopyRetentionPeriodResultSchema
>

export const SnapshotCopyDisabledFaultSchema = Type.Any({ ref: 'SnapshotCopyDisabledFault' })

export type SnapshotCopyDisabledFault = Static<typeof SnapshotCopyDisabledFaultSchema>

export const SnapshotScheduleUpdateInProgressFaultSchema = Type.Any({
  ref: 'SnapshotScheduleUpdateInProgressFault',
})

export type SnapshotScheduleUpdateInProgressFault = Static<
  typeof SnapshotScheduleUpdateInProgressFaultSchema
>

export const PauseClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'PauseClusterResult' },
)

export type PauseClusterResult = Static<typeof PauseClusterResultSchema>

export const PurchaseReservedNodeOfferingResultSchema = Type.Object(
  { ReservedNode: Type.Optional(ReservedNodeSchema) },
  { ref: 'PurchaseReservedNodeOfferingResult' },
)

export type PurchaseReservedNodeOfferingResult = Static<
  typeof PurchaseReservedNodeOfferingResultSchema
>

export const ReservedNodeQuotaExceededFaultSchema = Type.Any({
  ref: 'ReservedNodeQuotaExceededFault',
})

export type ReservedNodeQuotaExceededFault = Static<typeof ReservedNodeQuotaExceededFaultSchema>

export const RebootClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'RebootClusterResult' },
)

export type RebootClusterResult = Static<typeof RebootClusterResultSchema>

export const ResizeClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ResizeClusterResult' },
)

export type ResizeClusterResult = Static<typeof ResizeClusterResultSchema>

export const RestoreFromClusterSnapshotResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'RestoreFromClusterSnapshotResult' },
)

export type RestoreFromClusterSnapshotResult = Static<typeof RestoreFromClusterSnapshotResultSchema>

export const InvalidRestoreFaultSchema = Type.Any({ ref: 'InvalidRestoreFault' })

export type InvalidRestoreFault = Static<typeof InvalidRestoreFaultSchema>

export const RestoreTableFromClusterSnapshotResultSchema = Type.Object(
  { TableRestoreStatus: Type.Optional(TableRestoreStatusSchema) },
  { ref: 'RestoreTableFromClusterSnapshotResult' },
)

export type RestoreTableFromClusterSnapshotResult = Static<
  typeof RestoreTableFromClusterSnapshotResultSchema
>

export const InProgressTableRestoreQuotaExceededFaultSchema = Type.Any({
  ref: 'InProgressTableRestoreQuotaExceededFault',
})

export type InProgressTableRestoreQuotaExceededFault = Static<
  typeof InProgressTableRestoreQuotaExceededFaultSchema
>

export const InvalidTableRestoreArgumentFaultSchema = Type.Any({
  ref: 'InvalidTableRestoreArgumentFault',
})

export type InvalidTableRestoreArgumentFault = Static<typeof InvalidTableRestoreArgumentFaultSchema>

export const ResumeClusterResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ResumeClusterResult' },
)

export type ResumeClusterResult = Static<typeof ResumeClusterResultSchema>

export const RevokeClusterSecurityGroupIngressResultSchema = Type.Object(
  { ClusterSecurityGroup: Type.Optional(ClusterSecurityGroupSchema) },
  { ref: 'RevokeClusterSecurityGroupIngressResult' },
)

export type RevokeClusterSecurityGroupIngressResult = Static<
  typeof RevokeClusterSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = Type.Any({ ref: 'AuthorizationNotFoundFault' })

export type AuthorizationNotFoundFault = Static<typeof AuthorizationNotFoundFaultSchema>

export const EndpointAuthorizationNotFoundFaultSchema = Type.Any({
  ref: 'EndpointAuthorizationNotFoundFault',
})

export type EndpointAuthorizationNotFoundFault = Static<
  typeof EndpointAuthorizationNotFoundFaultSchema
>

export const RevokeSnapshotAccessResultSchema = Type.Object(
  { Snapshot: Type.Optional(SnapshotSchema) },
  { ref: 'RevokeSnapshotAccessResult' },
)

export type RevokeSnapshotAccessResult = Static<typeof RevokeSnapshotAccessResultSchema>

export const RotateEncryptionKeyResultSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'RotateEncryptionKeyResult' },
)

export type RotateEncryptionKeyResult = Static<typeof RotateEncryptionKeyResultSchema>

export const AcceptReservedNodeExchangeInputMessageSchema = Type.Object(
  {
    ReservedNodeId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A string representing the node identifier of the DC1 Reserved Node to be exchanged.',
      }),
    ]),
    TargetReservedNodeOfferingId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier of the DC2 Reserved Node offering to be used for the exchange. You can obtain the value for the parameter by calling <a>GetReservedNodeExchangeOfferings</a> ',
      }),
    ]),
  },
  { ref: 'AcceptReservedNodeExchangeInputMessage' },
)

export type AcceptReservedNodeExchangeInputMessage = Static<
  typeof AcceptReservedNodeExchangeInputMessageSchema
>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('restore-cluster'),
    Type.Literal('recommend-node-config'),
    Type.Literal('resize-cluster'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const AssociateDataShareConsumerMessageSchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the datashare that the consumer is to use with the account or the namespace.',
      }),
    ]),
    AssociateEntireAccount: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies whether the datashare is associated with the entire account.',
        }),
      ]),
    ),
    ConsumerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the consumer that is associated with the datashare.',
        }),
      ]),
    ),
    ConsumerRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'From a datashare consumer account, associates a datashare with all existing and future namespaces in the specified Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateDataShareConsumerMessage' },
)

export type AssociateDataShareConsumerMessage = Static<
  typeof AssociateDataShareConsumerMessageSchema
>

export const AttributeNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AttributeNameList',
})

export type AttributeNameList = Static<typeof AttributeNameListSchema>

export const AuthorizeClusterSecurityGroupIngressMessageSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the security group to which the ingress rule is added.',
      }),
    ]),
    CIDRIP: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IP range to be added the Amazon Redshift security group.' }),
      ]),
    ),
    EC2SecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The EC2 security group to be added the Amazon Redshift security group.',
        }),
      ]),
    ),
    EC2SecurityGroupOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account number of the owner of the security group specified by the <i>EC2SecurityGroupName</i> parameter. The Amazon Web Services Access Key ID is not an acceptable value. </p> <p>Example: <code>111122223333</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'AuthorizeClusterSecurityGroupIngressMessage', description: '<p/>' },
)

export type AuthorizeClusterSecurityGroupIngressMessage = Static<
  typeof AuthorizeClusterSecurityGroupIngressMessageSchema
>

export const AuthorizeDataShareMessageSchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the datashare that producers are to authorize sharing for.',
      }),
    ]),
    ConsumerIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the data consumer that is authorized to access the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      }),
    ]),
  },
  { ref: 'AuthorizeDataShareMessage' },
)

export type AuthorizeDataShareMessage = Static<typeof AuthorizeDataShareMessageSchema>

export const AuthorizeEndpointAccessMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster identifier of the cluster to grant access to.' }),
      ]),
    ),
    Account: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID to grant access to.' }),
    ]),
    VpcIds: Type.Optional(
      Type.Intersect([
        VpcIdentifierListSchema,
        Type.Any({
          description: 'The virtual private cloud (VPC) identifiers to grant access to.',
        }),
      ]),
    ),
  },
  { ref: 'AuthorizeEndpointAccessMessage' },
)

export type AuthorizeEndpointAccessMessage = Static<typeof AuthorizeEndpointAccessMessageSchema>

export const AuthorizeSnapshotAccessMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the snapshot the account is authorized to restore.',
        }),
      ]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the snapshot to authorize access to.',
        }),
      ]),
    ),
    SnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
        }),
      ]),
    ),
    AccountWithRestoreAccess: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the Amazon Web Services account authorized to restore the specified snapshot.</p> <p>To share a snapshot with Amazon Web Services Support, specify amazon-redshift-support.</p>',
      }),
    ]),
  },
  { ref: 'AuthorizeSnapshotAccessMessage', description: '<p/>' },
)

export type AuthorizeSnapshotAccessMessage = Static<typeof AuthorizeSnapshotAccessMessageSchema>

export const DeleteClusterSnapshotMessageListSchema = Type.Array(
  Type.Intersect([DeleteClusterSnapshotMessageSchema, Type.Any()]),
  { ref: 'DeleteClusterSnapshotMessageList' },
)

export type DeleteClusterSnapshotMessageList = Static<typeof DeleteClusterSnapshotMessageListSchema>

export const BatchDeleteClusterSnapshotsRequestSchema = Type.Object(
  {
    Identifiers: Type.Intersect([
      DeleteClusterSnapshotMessageListSchema,
      Type.Any({ description: 'A list of identifiers for the snapshots that you want to delete.' }),
    ]),
  },
  { ref: 'BatchDeleteClusterSnapshotsRequest' },
)

export type BatchDeleteClusterSnapshotsRequest = Static<
  typeof BatchDeleteClusterSnapshotsRequestSchema
>

export const BatchModifyClusterSnapshotsMessageSchema = Type.Object(
  {
    SnapshotIdentifierList: Type.Intersect([
      SnapshotIdentifierListSchema,
      Type.Any({ description: 'A list of snapshot identifiers you want to modify.' }),
    ]),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If you specify the value -1, the manual snapshot is retained indefinitely.</p> <p>The number must be either -1 or an integer between 1 and 3,653.</p> <p>If you decrease the manual snapshot retention period from its current value, existing manual snapshots that fall outside of the new retention period will return an error. If you want to suppress the errors and delete the snapshots, use the force option. </p>',
        }),
      ]),
    ),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value indicating whether to override an exception if the retention period has passed. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchModifyClusterSnapshotsMessage' },
)

export type BatchModifyClusterSnapshotsMessage = Static<
  typeof BatchModifyClusterSnapshotsMessageSchema
>

export const CancelResizeMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier for the cluster that you want to cancel a resize operation for.',
      }),
    ]),
  },
  { ref: 'CancelResizeMessage' },
)

export type CancelResizeMessage = Static<typeof CancelResizeMessageSchema>

export const ClusterSecurityGroupNameListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'ClusterSecurityGroupNameList' },
)

export type ClusterSecurityGroupNameList = Static<typeof ClusterSecurityGroupNameListSchema>

export const CopyClusterSnapshotMessageSchema = Type.Object(
  {
    SourceSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier for the source snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid automated snapshot whose state is <code>available</code>.</p> </li> </ul>',
      }),
    ]),
    SourceSnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The identifier of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid cluster.</p> </li> </ul>',
        }),
      ]),
    ),
    TargetSnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier given to the new manual snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for the Amazon Web Services account that is making the request.</p> </li> </ul>',
      }),
    ]),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CopyClusterSnapshotMessage', description: '<p/>' },
)

export type CopyClusterSnapshotMessage = Static<typeof CopyClusterSnapshotMessageSchema>

export const CreateAuthenticationProfileMessageSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Intersect([
      AuthenticationProfileNameStringSchema,
      Type.Any({ description: 'The name of the authentication profile to be created.' }),
    ]),
    AuthenticationProfileContent: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      }),
    ]),
  },
  { ref: 'CreateAuthenticationProfileMessage' },
)

export type CreateAuthenticationProfileMessage = Static<
  typeof CreateAuthenticationProfileMessageSchema
>

export const VpcSecurityGroupIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'VpcSecurityGroupIdList',
})

export type VpcSecurityGroupIdList = Static<typeof VpcSecurityGroupIdListSchema>

export const IamRoleArnListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'IamRoleArnList',
})

export type IamRoleArnList = Static<typeof IamRoleArnListSchema>

export const CreateClusterMessageSchema = Type.Object(
  {
    DBName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the first database to be created when the cluster is created.</p> <p>To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_creating_database.html">Create a Database</a> in the Amazon Redshift Database Developer Guide. </p> <p>Default: <code>dev</code> </p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>Must contain only lowercase letters.</p> </li> <li> <p>Cannot be a word that is reserved by the service. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. The identifier also appears in the Amazon Redshift console.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>myexamplecluster</code> </p>',
      }),
    ]),
    ClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of the cluster. When cluster type is specified as</p> <ul> <li> <p> <code>single-node</code>, the <b>NumberOfNodes</b> parameter is not required.</p> </li> <li> <p> <code>multi-node</code>, the <b>NumberOfNodes</b> parameter is required.</p> </li> </ul> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p> <p>Default: <code>multi-node</code> </p>',
        }),
      ]),
    ),
    NodeType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The node type to be provisioned for the cluster. For information about node types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
      }),
    ]),
    MasterUsername: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The user name associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 - 128 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Must not contain a colon (:) or a slash (/).</p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
      }),
    ]),
    MasterUserPassword: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The password associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
      }),
    ]),
    ClusterSecurityGroups: Type.Optional(
      Type.Intersect([
        ClusterSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p>',
        }),
      ]),
    ),
    ClusterSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a cluster subnet group to be associated with this cluster.</p> <p>If this parameter is not provided the resulting cluster will be deployed outside virtual private cloud (VPC).</p>',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. For example, if you have several EC2 instances running in a specific Availability Zone, then you might want the cluster to be provisioned in the same zone in order to decrease network latency.</p> <p>Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint.</p> <p>Example: <code>us-east-2d</code> </p> <p>Constraint: The specified Availability Zone must be in the same region as the current endpoint.</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: A 30-minute window selected at random from an 8-hour block of time per region, occurring on a random day of the week. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    ClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: <code>1</code> </p> <p>Constraints: Must be a value from 0 to 35.</p>",
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the cluster accepts incoming connections.</p> <p>The cluster is accessible only via the JDBC and ODBC connection strings. Part of the connection string requires the port on which the cluster will listen for incoming connections.</p> <p>Default: <code>5439</code> </p> <p>Valid Values: <code>1150-65535</code> </p>',
        }),
      ]),
    ),
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version of the Amazon Redshift engine software that you want to deploy on the cluster.</p> <p>The version selected runs on all the nodes in the cluster.</p> <p>Constraints: Only version 1.0 is currently available.</p> <p>Example: <code>1.0</code> </p>',
        }),
      ]),
    ),
    AllowVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster.</p> <p>When a new major version of the Amazon Redshift engine is released, you can request that the service automatically apply upgrades during the maintenance window to the Amazon Redshift engine that is running on your cluster.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of compute nodes in the cluster. This parameter is required when the <b>ClusterType</b> parameter is specified as <code>multi-node</code>. </p> <p>For information about determining how many nodes you need, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>If you don\'t specify this parameter, you get a single-node cluster. When requesting a multi-node cluster, you must specify the number of nodes that you want in the cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints: Value must be at least 1 and no more than 100.</p>',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'If <code>true</code>, the cluster can be accessed from a public network. ',
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, the data in the cluster is encrypted at rest. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
        }),
      ]),
    ),
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
        }),
      ]),
    ),
    ElasticIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. Don\'t specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    AdditionalInfo: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved.' })]),
    ),
    IamRoles: Type.Optional(
      Type.Intersect([
        IamRoleArnListSchema,
        Type.Any({
          description:
            '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
        }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "An optional parameter for the name of the maintenance track for the cluster. If you don't provide a maintenance track name, the cluster is assigned to the <code>current</code> track.",
        }),
      ]),
    ),
    SnapshotScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the snapshot schedule.' }),
      ]),
    ),
    AvailabilityZoneRelocation: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is created.',
        }),
      ]),
    ),
    AquaConfigurationStatus: Type.Optional(
      Type.Intersect([
        AquaConfigurationStatusSchema,
        Type.Any({
          description:
            'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
    DefaultIamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was created. ',
        }),
      ]),
    ),
    LoadSampleData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A flag that specifies whether to load sample data once the cluster is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterMessage', description: '<p/>' },
)

export type CreateClusterMessage = Static<typeof CreateClusterMessageSchema>

export const CreateClusterParameterGroupMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique withing your Amazon Web Services account.</p> </li> </ul> <note> <p>This value is stored as a lower-case string.</p> </note>',
      }),
    ]),
    ParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Redshift engine version to which the cluster parameter group applies. The cluster engine version determines the set of parameters.</p> <p>To get a list of valid parameter group family names, you can call <a>DescribeClusterParameterGroups</a>. By default, Amazon Redshift returns a list of all the parameter groups that are owned by your Amazon Web Services account, including the default parameter groups for each Amazon Redshift engine version. The parameter group family names associated with the default parameter groups provide you the valid values. For example, a valid family name is "redshift-1.0". </p>',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description of the parameter group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateClusterParameterGroupMessage', description: '<p/>' },
)

export type CreateClusterParameterGroupMessage = Static<
  typeof CreateClusterParameterGroupMessageSchema
>

export const CreateClusterSecurityGroupMessageSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the security group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all security groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesecuritygroup</code> </p>',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the security group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateClusterSecurityGroupMessage', description: '<p/>' },
)

export type CreateClusterSecurityGroupMessage = Static<
  typeof CreateClusterSecurityGroupMessageSchema
>

export const CreateClusterSnapshotMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A unique identifier for the snapshot that you are requesting. This identifier must be unique for all snapshots within the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>',
      }),
    ]),
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The cluster identifier for which you want a snapshot.' }),
    ]),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateClusterSnapshotMessage', description: '<p/>' },
)

export type CreateClusterSnapshotMessage = Static<typeof CreateClusterSnapshotMessageSchema>

export const SubnetIdentifierListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'SubnetIdentifierList',
})

export type SubnetIdentifierList = Static<typeof SubnetIdentifierListSchema>

export const CreateClusterSubnetGroupMessageSchema = Type.Object(
  {
    ClusterSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the subnet group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all subnet groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesubnetgroup</code> </p>',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description for the subnet group.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({
        description:
          'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateClusterSubnetGroupMessage', description: '<p/>' },
)

export type CreateClusterSubnetGroupMessage = Static<typeof CreateClusterSubnetGroupMessageSchema>

export const CreateEndpointAccessMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster identifier of the cluster to access.' }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID of the owner of the cluster. This is only required if the cluster is in another Amazon Web Services account.',
        }),
      ]),
    ),
    EndpointName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The Redshift-managed VPC endpoint name.</p> <p>An endpoint name must contain 1-30 characters. Valid characters are A-Z, a-z, 0-9, and hyphen(-). The first character must be a letter. The name can't contain two consecutive hyphens or end with a hyphen.</p>",
      }),
    ]),
    SubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The subnet group from which Amazon Redshift chooses the subnet to deploy the endpoint.',
      }),
    ]),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            'The security group that defines the ports, protocols, and sources for inbound traffic that you are authorizing into your endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEndpointAccessMessage' },
)

export type CreateEndpointAccessMessage = Static<typeof CreateEndpointAccessMessageSchema>

export const CreateEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the event subscription to be created.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    SnsTopicArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
      }),
    ]),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
        }),
      ]),
    ),
    SourceIds: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A boolean value; set to <code>true</code> to activate the subscription, and set to <code>false</code> to create the subscription but not activate it. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateEventSubscriptionMessage', description: '<p/>' },
)

export type CreateEventSubscriptionMessage = Static<typeof CreateEventSubscriptionMessageSchema>

export const CreateHsmClientCertificateMessageSchema = Type.Object(
  {
    HsmClientCertificateIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier to be assigned to the new HSM client certificate that the cluster will use to connect to the HSM to use the database encryption keys.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateHsmClientCertificateMessage', description: '<p/>' },
)

export type CreateHsmClientCertificateMessage = Static<
  typeof CreateHsmClientCertificateMessageSchema
>

export const CreateHsmConfigurationMessageSchema = Type.Object(
  {
    HsmConfigurationIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier to be assigned to the new Amazon Redshift HSM configuration.',
      }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A text description of the HSM configuration to be created.' }),
    ]),
    HsmIpAddress: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The IP address that the Amazon Redshift cluster must use to access the HSM.',
      }),
    ]),
    HsmPartitionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
      }),
    ]),
    HsmPartitionPassword: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The password required to access the HSM partition.' }),
    ]),
    HsmServerPublicCertificate: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The HSMs public certificate file. When using Cloud HSM, the file name is server.pem.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateHsmConfigurationMessage', description: '<p/>' },
)

export type CreateHsmConfigurationMessage = Static<typeof CreateHsmConfigurationMessageSchema>

export const CreateScheduledActionMessageSchema = Type.Object(
  {
    ScheduledActionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the scheduled action. The name must be unique within an account. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
    ]),
    TargetAction: Type.Intersect([
      ScheduledActionTypeSchema,
      Type.Any({
        description:
          'A JSON format string of the Amazon Redshift API operation with input parameters. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
    ]),
    Schedule: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The schedule in <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
      }),
    ]),
    IamRole: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>. ',
      }),
    ]),
    ScheduledActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the scheduled action. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The start time in UTC of the scheduled action. Before this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The end time in UTC of the scheduled action. After this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
      ]),
    ),
    Enable: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If true, the schedule is enabled. If false, the scheduled action does not trigger. For more information about <code>state</code> of the scheduled action, see <a>ScheduledAction</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateScheduledActionMessage' },
)

export type CreateScheduledActionMessage = Static<typeof CreateScheduledActionMessageSchema>

export const CreateSnapshotCopyGrantMessageSchema = Type.Object(
  {
    SnapshotCopyGrantName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the snapshot copy grant. This name must be unique in the region for the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier of the encrypted symmetric key to which to grant Amazon Redshift permission. If no key is specified, the default key is used.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  {
    ref: 'CreateSnapshotCopyGrantMessage',
    description: 'The result of the <code>CreateSnapshotCopyGrant</code> action.',
  },
)

export type CreateSnapshotCopyGrantMessage = Static<typeof CreateSnapshotCopyGrantMessageSchema>

export const CreateSnapshotScheduleMessageSchema = Type.Object(
  {
    ScheduleDefinitions: Type.Optional(
      Type.Intersect([
        ScheduleDefinitionListSchema,
        Type.Any({
          description:
            'The definition of the snapshot schedule. The definition is made up of schedule expressions, for example "cron(30 12 *)" or "rate(12 hours)". ',
        }),
      ]),
    ),
    ScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique identifier for a snapshot schedule. Only alphanumeric characters are allowed for the identifier.',
        }),
      ]),
    ),
    ScheduleDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the snapshot schedule.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'An optional set of tags you can use to search for the schedule.',
        }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([BooleanOptionalSchema, Type.Any({ description: '<p/>' })]),
    ),
    NextInvocations: Type.Optional(
      Type.Intersect([IntegerOptionalSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'CreateSnapshotScheduleMessage' },
)

export type CreateSnapshotScheduleMessage = Static<typeof CreateSnapshotScheduleMessageSchema>

export const CreateTagsMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) to which you want to add the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'One or more name/value pairs to add as tags to the specified resource. Each tag name is passed in with the parameter <code>Key</code> and the corresponding value is passed in with the parameter <code>Value</code>. The <code>Key</code> and <code>Value</code> parameters are separated by a comma (,). Separate multiple tags with a space. For example, <code>--tags "Key"="owner","Value"="admin" "Key"="environment","Value"="test" "Key"="version","Value"="1.0"</code>. ',
      }),
    ]),
  },
  {
    ref: 'CreateTagsMessage',
    description: 'Contains the output from the <code>CreateTags</code> action. ',
  },
)

export type CreateTagsMessage = Static<typeof CreateTagsMessageSchema>

export const CreateUsageLimitMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the cluster that you want to limit usage.' }),
    ]),
    FeatureType: Type.Intersect([
      UsageLimitFeatureTypeSchema,
      Type.Any({ description: 'The Amazon Redshift feature that you want to limit.' }),
    ]),
    LimitType: Type.Intersect([
      UsageLimitLimitTypeSchema,
      Type.Any({
        description:
          'The type of limit. Depending on the feature type, this can be based on a time duration or data size. If <code>FeatureType</code> is <code>spectrum</code>, then <code>LimitType</code> must be <code>data-scanned</code>. If <code>FeatureType</code> is <code>concurrency-scaling</code>, then <code>LimitType</code> must be <code>time</code>. If <code>FeatureType</code> is <code>cross-region-datasharing</code>, then <code>LimitType</code> must be <code>data-scanned</code>. ',
      }),
    ]),
    Amount: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB). The value must be a positive number. ',
      }),
    ]),
    Period: Type.Optional(
      Type.Intersect([
        UsageLimitPeriodSchema,
        Type.Any({
          description:
            'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
        }),
      ]),
    ),
    BreachAction: Type.Optional(
      Type.Intersect([
        UsageLimitBreachActionSchema,
        Type.Any({
          description:
            'The action that Amazon Redshift takes when the limit is reached. The default is log. For more information about this parameter, see <a>UsageLimit</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag instances.' })]),
    ),
  },
  { ref: 'CreateUsageLimitMessage' },
)

export type CreateUsageLimitMessage = Static<typeof CreateUsageLimitMessageSchema>

export const DataShareStatusForConsumerSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('AVAILABLE')],
  { ref: 'DataShareStatusForConsumer' },
)

export type DataShareStatusForConsumer = Static<typeof DataShareStatusForConsumerSchema>

export const DataShareStatusForProducerSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('AUTHORIZED'),
    Type.Literal('PENDING_AUTHORIZATION'),
    Type.Literal('DEAUTHORIZED'),
    Type.Literal('REJECTED'),
  ],
  { ref: 'DataShareStatusForProducer' },
)

export type DataShareStatusForProducer = Static<typeof DataShareStatusForProducerSchema>

export const DbGroupListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'DbGroupList',
})

export type DbGroupList = Static<typeof DbGroupListSchema>

export const DeauthorizeDataShareMessageSchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the datashare to remove authorization from.',
      }),
    ]),
    ConsumerIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the data consumer that is to have authorization removed from the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      }),
    ]),
  },
  { ref: 'DeauthorizeDataShareMessage' },
)

export type DeauthorizeDataShareMessage = Static<typeof DeauthorizeDataShareMessageSchema>

export const DeleteAuthenticationProfileMessageSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Intersect([
      AuthenticationProfileNameStringSchema,
      Type.Any({ description: 'The name of the authentication profile to delete.' }),
    ]),
  },
  { ref: 'DeleteAuthenticationProfileMessage' },
)

export type DeleteAuthenticationProfileMessage = Static<
  typeof DeleteAuthenticationProfileMessageSchema
>

export const DeleteClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must contain lowercase characters.</p> </li> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    SkipFinalClusterSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Determines whether a final snapshot of the cluster is created before Amazon Redshift deletes the cluster. If <code>true</code>, a final cluster snapshot is not created. If <code>false</code>, a final cluster snapshot is created before the cluster is deleted. </p> <note> <p>The <i>FinalClusterSnapshotIdentifier</i> parameter must be specified if <i>SkipFinalClusterSnapshot</i> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    FinalClusterSnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The identifier of the final snapshot that is to be created immediately before deleting the cluster. If this parameter is provided, <i>SkipFinalClusterSnapshot</i> must be <code>false</code>. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    FinalClusterSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteClusterMessage', description: '<p/>' },
)

export type DeleteClusterMessage = Static<typeof DeleteClusterMessageSchema>

export const DeleteClusterParameterGroupMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the parameter group to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>Cannot delete a default cluster parameter group.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DeleteClusterParameterGroupMessage', description: '<p/>' },
)

export type DeleteClusterParameterGroupMessage = Static<
  typeof DeleteClusterParameterGroupMessageSchema
>

export const DeleteClusterSecurityGroupMessageSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster security group to be deleted.' }),
    ]),
  },
  { ref: 'DeleteClusterSecurityGroupMessage', description: '<p/>' },
)

export type DeleteClusterSecurityGroupMessage = Static<
  typeof DeleteClusterSecurityGroupMessageSchema
>

export const DeleteClusterSubnetGroupMessageSchema = Type.Object(
  {
    ClusterSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster subnet group name to be deleted.' }),
    ]),
  },
  { ref: 'DeleteClusterSubnetGroupMessage', description: '<p/>' },
)

export type DeleteClusterSubnetGroupMessage = Static<typeof DeleteClusterSubnetGroupMessageSchema>

export const DeleteEndpointAccessMessageSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Redshift-managed VPC endpoint to delete.' }),
    ]),
  },
  { ref: 'DeleteEndpointAccessMessage' },
)

export type DeleteEndpointAccessMessage = Static<typeof DeleteEndpointAccessMessageSchema>

export const DeleteEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Amazon Redshift event notification subscription to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteEventSubscriptionMessage', description: '<p/>' },
)

export type DeleteEventSubscriptionMessage = Static<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteHsmClientCertificateMessageSchema = Type.Object(
  {
    HsmClientCertificateIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the HSM client certificate to be deleted.' }),
    ]),
  },
  { ref: 'DeleteHsmClientCertificateMessage', description: '<p/>' },
)

export type DeleteHsmClientCertificateMessage = Static<
  typeof DeleteHsmClientCertificateMessageSchema
>

export const DeleteHsmConfigurationMessageSchema = Type.Object(
  {
    HsmConfigurationIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier of the Amazon Redshift HSM configuration to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteHsmConfigurationMessage', description: '<p/>' },
)

export type DeleteHsmConfigurationMessage = Static<typeof DeleteHsmConfigurationMessageSchema>

export const DeleteScheduledActionMessageSchema = Type.Object(
  {
    ScheduledActionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the scheduled action to delete. ' }),
    ]),
  },
  { ref: 'DeleteScheduledActionMessage' },
)

export type DeleteScheduledActionMessage = Static<typeof DeleteScheduledActionMessageSchema>

export const DeleteSnapshotCopyGrantMessageSchema = Type.Object(
  {
    SnapshotCopyGrantName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the snapshot copy grant to delete.' }),
    ]),
  },
  {
    ref: 'DeleteSnapshotCopyGrantMessage',
    description: 'The result of the <code>DeleteSnapshotCopyGrant</code> action.',
  },
)

export type DeleteSnapshotCopyGrantMessage = Static<typeof DeleteSnapshotCopyGrantMessageSchema>

export const DeleteSnapshotScheduleMessageSchema = Type.Object(
  {
    ScheduleIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique identifier of the snapshot schedule to delete.' }),
    ]),
  },
  { ref: 'DeleteSnapshotScheduleMessage' },
)

export type DeleteSnapshotScheduleMessage = Static<typeof DeleteSnapshotScheduleMessageSchema>

export const TagKeyListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'TagKeyList',
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const DeleteTagsMessageSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) from which you want to remove the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The tag key that you want to delete.' }),
    ]),
  },
  {
    ref: 'DeleteTagsMessage',
    description: 'Contains the output from the <code>DeleteTags</code> action. ',
  },
)

export type DeleteTagsMessage = Static<typeof DeleteTagsMessageSchema>

export const DeleteUsageLimitMessageSchema = Type.Object(
  {
    UsageLimitId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the usage limit to delete.' }),
    ]),
  },
  { ref: 'DeleteUsageLimitMessage' },
)

export type DeleteUsageLimitMessage = Static<typeof DeleteUsageLimitMessageSchema>

export const DescribeAccountAttributesMessageSchema = Type.Object(
  {
    AttributeNames: Type.Optional(
      Type.Intersect([
        AttributeNameListSchema,
        Type.Any({ description: 'A list of attribute names.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountAttributesMessage' },
)

export type DescribeAccountAttributesMessage = Static<typeof DescribeAccountAttributesMessageSchema>

export const DescribeAuthenticationProfilesMessageSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Optional(
      Type.Intersect([
        AuthenticationProfileNameStringSchema,
        Type.Any({
          description:
            'The name of the authentication profile to describe. If not specified then all authentication profiles owned by the account are listed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAuthenticationProfilesMessage' },
)

export type DescribeAuthenticationProfilesMessage = Static<
  typeof DescribeAuthenticationProfilesMessageSchema
>

export const DescribeClusterDbRevisionsMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique identifier for a cluster whose <code>ClusterDbRevisions</code> you are requesting. This parameter is case sensitive. All clusters defined for an account are returned by default.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified MaxRecords value, a value is returned in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Default: 100</p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>DescribeClusterDbRevisions</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <code>ClusterIdentifier</code> parameter, or the <code>marker</code> parameter, but not both.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterDbRevisionsMessage' },
)

export type DescribeClusterDbRevisionsMessage = Static<
  typeof DescribeClusterDbRevisionsMessageSchema
>

export const TagValueListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'TagValueList',
})

export type TagValueList = Static<typeof TagValueListSchema>

export const DescribeClusterParameterGroupsMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of a specific parameter group for which to return details. By default, details about all parameter groups and the default parameter group are returned.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameterGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching cluster parameter groups that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching cluster parameter groups that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterParameterGroupsMessage', description: '<p/>' },
)

export type DescribeClusterParameterGroupsMessage = Static<
  typeof DescribeClusterParameterGroupsMessageSchema
>

export const DescribeClusterParametersMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of a cluster parameter group for which to return details.',
      }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The parameter types to return. Specify <code>user</code> to show parameters that are different form the default. Similarly, specify <code>engine-default</code> to show parameters that are the same as the default parameter group. </p> <p>Default: All parameter types returned.</p> <p>Valid Values: <code>user</code> | <code>engine-default</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterParametersMessage', description: '<p/>' },
)

export type DescribeClusterParametersMessage = Static<typeof DescribeClusterParametersMessageSchema>

export const DescribeClusterSecurityGroupsMessageSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a cluster security group for which you are requesting details. You must specify either the <b>Marker</b> parameter or a <b>ClusterSecurityGroupName</b> parameter, but not both. </p> <p> Example: <code>securitygroup1</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSecurityGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You must specify either the <b>ClusterSecurityGroupName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching cluster security groups that are associated with the specified key or keys. For example, suppose that you have security groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching cluster security groups that are associated with the specified tag value or values. For example, suppose that you have security groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterSecurityGroupsMessage', description: '<p/>' },
)

export type DescribeClusterSecurityGroupsMessage = Static<
  typeof DescribeClusterSecurityGroupsMessageSchema
>

export const SnapshotSortingEntityListSchema = Type.Array(
  Type.Intersect([SnapshotSortingEntitySchema, Type.Any()]),
  { ref: 'SnapshotSortingEntityList' },
)

export type SnapshotSortingEntityList = Static<typeof SnapshotSortingEntityListSchema>

export const DescribeClusterSnapshotsMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the cluster which generated the requested snapshots.',
        }),
      ]),
    ),
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The snapshot identifier of the snapshot about which to return information.',
        }),
      ]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe cluster snapshots.',
        }),
      ]),
    ),
    SnapshotType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of snapshots for which you are requesting information. By default, snapshots of all types are returned.</p> <p>Valid Values: <code>automated</code> | <code>manual</code> </p>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>A value that requests only snapshots created at or after the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>A time value that requests only snapshots created at or before the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 500.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSnapshots</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    OwnerAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account used to create or copy the snapshot. Use this field to filter the results to snapshots owned by a particular account. To describe snapshots you own, either specify your Amazon Web Services account, or do not specify the parameter.',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching cluster snapshots that are associated with the specified key or keys. For example, suppose that you have snapshots that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching cluster snapshots that are associated with the specified tag value or values. For example, suppose that you have snapshots that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
    ClusterExists: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>A value that indicates whether to return snapshots only for an existing cluster. You can perform table-level restore only by using a snapshot of an existing cluster, that is, a cluster that has not been deleted. Values for this parameter work as follows: </p> <ul> <li> <p>If <code>ClusterExists</code> is set to <code>true</code>, <code>ClusterIdentifier</code> is required.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> isn't specified, all snapshots associated with deleted clusters (orphaned snapshots) are returned. </p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for a deleted cluster, snapshots associated with that cluster are returned.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for an existing cluster, no snapshots are returned. </p> </li> </ul>",
        }),
      ]),
    ),
    SortingEntities: Type.Optional(
      Type.Intersect([SnapshotSortingEntityListSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'DescribeClusterSnapshotsMessage', description: '<p/>' },
)

export type DescribeClusterSnapshotsMessage = Static<typeof DescribeClusterSnapshotsMessageSchema>

export const DescribeClusterSubnetGroupsMessageSchema = Type.Object(
  {
    ClusterSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster subnet group for which information is requested.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSubnetGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching cluster subnet groups that are associated with the specified key or keys. For example, suppose that you have subnet groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching cluster subnet groups that are associated with the specified tag value or values. For example, suppose that you have subnet groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterSubnetGroupsMessage', description: '<p/>' },
)

export type DescribeClusterSubnetGroupsMessage = Static<
  typeof DescribeClusterSubnetGroupsMessageSchema
>

export const DescribeClusterTracksMessageSchema = Type.Object(
  {
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the maintenance track. ' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'An integer value for the maximum number of maintenance tracks to return.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeClusterTracks</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterTracksMessage' },
)

export type DescribeClusterTracksMessage = Static<typeof DescribeClusterTracksMessageSchema>

export const DescribeClusterVersionsMessageSchema = Type.Object(
  {
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The specific cluster version to return.</p> <p>Example: <code>1.0</code> </p>',
        }),
      ]),
    ),
    ClusterParameterGroupFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a specific cluster parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterVersions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClusterVersionsMessage', description: '<p/>' },
)

export type DescribeClusterVersionsMessage = Static<typeof DescribeClusterVersionsMessageSchema>

export const DescribeClustersMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of a cluster whose properties you are requesting. This parameter is case sensitive.</p> <p>The default is that all clusters defined for an account are returned.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>ClusterIdentifier</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching clusters that are associated with the specified key or keys. For example, suppose that you have clusters that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching clusters that are associated with the specified tag value or values. For example, suppose that you have clusters that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersMessage', description: '<p/>' },
)

export type DescribeClustersMessage = Static<typeof DescribeClustersMessageSchema>

export const DescribeDataSharesForConsumerMessageSchema = Type.Object(
  {
    ConsumerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the consumer that returns in the list of datashares.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataShareStatusForConsumerSchema,
        Type.Any({
          description:
            'An identifier giving the status of a datashare in the consumer cluster. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesForConsumerMessage' },
)

export type DescribeDataSharesForConsumerMessage = Static<
  typeof DescribeDataSharesForConsumerMessageSchema
>

export const DescribeDataSharesForProducerMessageSchema = Type.Object(
  {
    ProducerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the producer that returns in the list of datashares.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataShareStatusForProducerSchema,
        Type.Any({
          description:
            'An identifier giving the status of a datashare in the producer. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesForProducerMessage' },
)

export type DescribeDataSharesForProducerMessage = Static<
  typeof DescribeDataSharesForProducerMessageSchema
>

export const DescribeDataSharesMessageSchema = Type.Object(
  {
    DataShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the datashare to describe details of.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataSharesMessage' },
)

export type DescribeDataSharesMessage = Static<typeof DescribeDataSharesMessageSchema>

export const DescribeDefaultClusterParametersMessageSchema = Type.Object(
  {
    ParameterGroupFamily: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster parameter group family.' }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDefaultClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDefaultClusterParametersMessage', description: '<p/>' },
)

export type DescribeDefaultClusterParametersMessage = Static<
  typeof DescribeDefaultClusterParametersMessageSchema
>

export const DescribeEndpointAccessMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster identifier associated with the described endpoint.' }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID of the owner of the cluster.',
        }),
      ]),
    ),
    EndpointName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the endpoint to be described.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The virtual private cloud (VPC) identifier with access to the cluster.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointAccessMessage' },
)

export type DescribeEndpointAccessMessage = Static<typeof DescribeEndpointAccessMessageSchema>

export const DescribeEndpointAuthorizationMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster identifier of the cluster to access.' }),
      ]),
    ),
    Account: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID of either the cluster owner (grantor) or grantee. If <code>Grantee</code> parameter is true, then the <code>Account</code> value is of the grantor.',
        }),
      ]),
    ),
    Grantee: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Indicates whether to check authorization from a grantor or grantee point of view. If true, Amazon Redshift returns endpoint authorizations that you've been granted. If false (default), checks authorization from a grantor point of view.",
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointAuthorizationMessage' },
)

export type DescribeEndpointAuthorizationMessage = Static<
  typeof DescribeEndpointAuthorizationMessageSchema
>

export const DescribeEventCategoriesMessageSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The source type, such as cluster or parameter group, to which the described event categories apply.</p> <p>Valid values: cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, and scheduled-action.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventCategoriesMessage', description: '<p/>' },
)

export type DescribeEventCategoriesMessage = Static<typeof DescribeEventCategoriesMessageSchema>

export const DescribeEventSubscriptionsMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon Redshift event notification subscription to be described.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a DescribeEventSubscriptions request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching event notification subscriptions that are associated with the specified key or keys. For example, suppose that you have subscriptions that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching event notification subscriptions that are associated with the specified tag value or values. For example, suppose that you have subscriptions that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventSubscriptionsMessage', description: '<p/>' },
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
            '<p>The identifier of the event source for which events will be returned. If this parameter is not specified, then all sources are included in the response.</p> <p>Constraints:</p> <p>If <i>SourceIdentifier</i> is supplied, <i>SourceType</i> must also be provided.</p> <ul> <li> <p>Specify a cluster identifier when <i>SourceType</i> is <code>cluster</code>.</p> </li> <li> <p>Specify a cluster security group name when <i>SourceType</i> is <code>cluster-security-group</code>.</p> </li> <li> <p>Specify a cluster parameter group name when <i>SourceType</i> is <code>cluster-parameter-group</code>.</p> </li> <li> <p>Specify a cluster snapshot identifier when <i>SourceType</i> is <code>cluster-snapshot</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            '<p>The event source to retrieve events for. If no value is specified, all events are returned.</p> <p>Constraints:</p> <p>If <i>SourceType</i> is supplied, <i>SourceIdentifier</i> must also be provided.</p> <ul> <li> <p>Specify <code>cluster</code> when <i>SourceIdentifier</i> is a cluster identifier.</p> </li> <li> <p>Specify <code>cluster-security-group</code> when <i>SourceIdentifier</i> is a cluster security group name.</p> </li> <li> <p>Specify <code>cluster-parameter-group</code> when <i>SourceIdentifier</i> is a cluster parameter group name.</p> </li> <li> <p>Specify <code>cluster-snapshot</code> when <i>SourceIdentifier</i> is a cluster snapshot identifier.</p> </li> </ul>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of minutes prior to the time of the request for which to retrieve events. For example, if the request is sent at 18:00 and you specify a duration of 60, then only events which have occurred after 17:00 will be returned.</p> <p>Default: <code>60</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeEvents</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsMessage', description: '<p/>' },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const DescribeHsmClientCertificatesMessageSchema = Type.Object(
  {
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of a specific HSM client certificate for which you want information. If no identifier is specified, information is returned for all HSM client certificates owned by your Amazon Web Services account.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmClientCertificates</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching HSM client certificates that are associated with the specified key or keys. For example, suppose that you have HSM client certificates that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching HSM client certificates that are associated with the specified tag value or values. For example, suppose that you have HSM client certificates that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHsmClientCertificatesMessage', description: '<p/>' },
)

export type DescribeHsmClientCertificatesMessage = Static<
  typeof DescribeHsmClientCertificatesMessageSchema
>

export const DescribeHsmConfigurationsMessageSchema = Type.Object(
  {
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of a specific Amazon Redshift HSM configuration to be described. If no identifier is specified, information is returned for all HSM configurations owned by your Amazon Web Services account.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmConfigurations</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching HSM configurations that are associated with the specified key or keys. For example, suppose that you have HSM configurations that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching HSM configurations that are associated with the specified tag value or values. For example, suppose that you have HSM configurations that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHsmConfigurationsMessage', description: '<p/>' },
)

export type DescribeHsmConfigurationsMessage = Static<typeof DescribeHsmConfigurationsMessageSchema>

export const DescribeLoggingStatusMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster from which to get the logging status.</p> <p>Example: <code>examplecluster</code> </p>',
      }),
    ]),
  },
  { ref: 'DescribeLoggingStatusMessage', description: '<p/>' },
)

export type DescribeLoggingStatusMessage = Static<typeof DescribeLoggingStatusMessageSchema>

export const NodeConfigurationOptionsFilterListSchema = Type.Array(
  Type.Intersect([NodeConfigurationOptionsFilterSchema, Type.Any()]),
  { ref: 'NodeConfigurationOptionsFilterList' },
)

export type NodeConfigurationOptionsFilterList = Static<
  typeof NodeConfigurationOptionsFilterListSchema
>

export const DescribeNodeConfigurationOptionsMessageSchema = Type.Object(
  {
    ActionType: Type.Intersect([
      ActionTypeSchema,
      Type.Any({
        description:
          'The action type to evaluate for possible node configurations. Specify "restore-cluster" to get configuration combinations based on an existing snapshot. Specify "recommend-node-config" to get configuration recommendations based on an existing cluster or snapshot. Specify "resize-cluster" to get configuration combinations for elastic resize based on an existing cluster. ',
      }),
    ]),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the cluster to evaluate for possible node configurations.',
        }),
      ]),
    ),
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the snapshot to evaluate for possible node configurations.',
        }),
      ]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe node configuration.',
        }),
      ]),
    ),
    OwnerAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        NodeConfigurationOptionsFilterListSchema,
        Type.Any({
          description: 'A set of name, operator, and value items to filter the results.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeNodeConfigurationOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>500</code> </p> <p>Constraints: minimum 100, maximum 500.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNodeConfigurationOptionsMessage' },
)

export type DescribeNodeConfigurationOptionsMessage = Static<
  typeof DescribeNodeConfigurationOptionsMessageSchema
>

export const DescribeOrderableClusterOptionsMessageSchema = Type.Object(
  {
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The version filter value. Specify this parameter to show only the available offerings matching the specified version.</p> <p>Default: All versions.</p> <p>Constraints: Must be one of the version returned from <a>DescribeClusterVersions</a>.</p>',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The node type filter value. Specify this parameter to show only the available offerings matching the specified node type.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeOrderableClusterOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrderableClusterOptionsMessage', description: '<p/>' },
)

export type DescribeOrderableClusterOptionsMessage = Static<
  typeof DescribeOrderableClusterOptionsMessageSchema
>

export const PartnerIntegrationAccountIdSchema = Type.String({
  ref: 'PartnerIntegrationAccountId',
  pattern: '^[0-9]+$',
  minLength: 12,
  maxLength: 12,
})

export type PartnerIntegrationAccountId = Static<typeof PartnerIntegrationAccountIdSchema>

export const PartnerIntegrationClusterIdentifierSchema = Type.String({
  ref: 'PartnerIntegrationClusterIdentifier',
  pattern: '^[a-zA-Z0-9\\-]+$',
  maxLength: 63,
})

export type PartnerIntegrationClusterIdentifier = Static<
  typeof PartnerIntegrationClusterIdentifierSchema
>

export const DescribePartnersInputMessageSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      PartnerIntegrationAccountIdSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
    ]),
    ClusterIdentifier: Type.Intersect([
      PartnerIntegrationClusterIdentifierSchema,
      Type.Any({
        description:
          'The cluster identifier of the cluster whose partner integration is being described.',
      }),
    ]),
    DatabaseName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationDatabaseNameSchema,
        Type.Any({
          description:
            'The name of the database whose partner integration is being described. If database name is not specified, then all databases in the cluster are described.',
        }),
      ]),
    ),
    PartnerName: Type.Optional(
      Type.Intersect([
        PartnerIntegrationPartnerNameSchema,
        Type.Any({
          description:
            'The name of the partner that is being described. If partner name is not specified, then all partner integrations are described.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePartnersInputMessage' },
)

export type DescribePartnersInputMessage = Static<typeof DescribePartnersInputMessageSchema>

export const DescribeReservedNodeExchangeStatusInputMessageSchema = Type.Object(
  {
    ReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the source reserved node in a reserved-node exchange request.',
        }),
      ]),
    ),
    ReservedNodeExchangeRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the reserved-node exchange request.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReservedNodeExchangeStatusInputMessage' },
)

export type DescribeReservedNodeExchangeStatusInputMessage = Static<
  typeof DescribeReservedNodeExchangeStatusInputMessageSchema
>

export const DescribeReservedNodeOfferingsMessageSchema = Type.Object(
  {
    ReservedNodeOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the offering.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodeOfferings</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReservedNodeOfferingsMessage', description: '<p/>' },
)

export type DescribeReservedNodeOfferingsMessage = Static<
  typeof DescribeReservedNodeOfferingsMessageSchema
>

export const DescribeReservedNodesMessageSchema = Type.Object(
  {
    ReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifier for the node reservation.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodes</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReservedNodesMessage', description: '<p/>' },
)

export type DescribeReservedNodesMessage = Static<typeof DescribeReservedNodesMessageSchema>

export const DescribeResizeMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of a cluster whose resize progress you are requesting. This parameter is case-sensitive.</p> <p>By default, resize operations for all clusters defined for an Amazon Web Services account are returned.</p>',
      }),
    ]),
  },
  { ref: 'DescribeResizeMessage', description: '<p/>' },
)

export type DescribeResizeMessage = Static<typeof DescribeResizeMessageSchema>

export const ScheduledActionTypeValuesSchema = Type.Union(
  [Type.Literal('ResizeCluster'), Type.Literal('PauseCluster'), Type.Literal('ResumeCluster')],
  { ref: 'ScheduledActionTypeValues' },
)

export type ScheduledActionTypeValues = Static<typeof ScheduledActionTypeValuesSchema>

export const ScheduledActionFilterListSchema = Type.Array(
  Type.Intersect([ScheduledActionFilterSchema, Type.Any()]),
  { ref: 'ScheduledActionFilterList' },
)

export type ScheduledActionFilterList = Static<typeof ScheduledActionFilterListSchema>

export const DescribeScheduledActionsMessageSchema = Type.Object(
  {
    ScheduledActionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the scheduled action to retrieve. ' }),
      ]),
    ),
    TargetActionType: Type.Optional(
      Type.Intersect([
        ScheduledActionTypeValuesSchema,
        Type.Any({ description: 'The type of the scheduled actions to retrieve. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The start time in UTC of the scheduled actions to retrieve. Only active scheduled actions that have invocations after this time are retrieved.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The end time in UTC of the scheduled action to retrieve. Only active scheduled actions that have invocations before this time are retrieved.',
        }),
      ]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If true, retrieve only active scheduled actions. If false, retrieve only disabled scheduled actions. ',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ScheduledActionFilterListSchema,
        Type.Any({ description: 'List of scheduled action filters. ' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScheduledActionsMessage' },
)

export type DescribeScheduledActionsMessage = Static<typeof DescribeScheduledActionsMessageSchema>

export const DescribeSnapshotCopyGrantsMessageSchema = Type.Object(
  {
    SnapshotCopyGrantName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the snapshot copy grant.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotCopyGrantsMessage',
    description: 'The result of the <code>DescribeSnapshotCopyGrants</code> action.',
  },
)

export type DescribeSnapshotCopyGrantsMessage = Static<
  typeof DescribeSnapshotCopyGrantsMessageSchema
>

export const DescribeSnapshotSchedulesMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the cluster whose snapshot schedules you want to view.',
        }),
      ]),
    ),
    ScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for a snapshot schedule.' }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({ description: 'The key value for a snapshot schedule tag.' }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description: 'The value corresponding to the key of the snapshot schedule tag.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSnapshotSchedulesMessage' },
)

export type DescribeSnapshotSchedulesMessage = Static<typeof DescribeSnapshotSchedulesMessageSchema>

export const DescribeTableRestoreStatusMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Redshift cluster that the table is being restored to.',
        }),
      ]),
    ),
    TableRestoreRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier of the table restore request to return status for. If you don't specify a <code>TableRestoreRequestId</code> value, then <code>DescribeTableRestoreStatus</code> returns the status of all in-progress table restore requests.",
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>DescribeTableRestoreStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTableRestoreStatusMessage', description: '<p/>' },
)

export type DescribeTableRestoreStatusMessage = Static<
  typeof DescribeTableRestoreStatusMessageSchema
>

export const DescribeTagsMessageSchema = Type.Object(
  {
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for which you want to describe the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of resource with which you want to view tags. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> <li> <p>Snapshot copy grant</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Specifying Policy Elements: Actions, Effects, Resources, and Principals</a> in the Amazon Redshift Cluster Management Guide. </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTagsMessage', description: '<p/>' },
)

export type DescribeTagsMessage = Static<typeof DescribeTagsMessageSchema>

export const DescribeUsageLimitsMessageSchema = Type.Object(
  {
    UsageLimitId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the usage limit to describe.' }),
      ]),
    ),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the cluster for which you want to describe usage limits.',
        }),
      ]),
    ),
    FeatureType: Type.Optional(
      Type.Intersect([
        UsageLimitFeatureTypeSchema,
        Type.Any({ description: 'The feature type for which you want to describe usage limits.' }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeUsageLimits</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A tag key or keys for which you want to return all matching usage limit objects that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the usage limit objects have either or both of these tag keys associated with them.',
        }),
      ]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A tag value or values for which you want to return all matching usage limit objects that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the usage limit objects that have either or both of these tag values associated with them.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUsageLimitsMessage' },
)

export type DescribeUsageLimitsMessage = Static<typeof DescribeUsageLimitsMessageSchema>

export const DisableLoggingMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster on which logging is to be stopped.</p> <p>Example: <code>examplecluster</code> </p>',
      }),
    ]),
  },
  { ref: 'DisableLoggingMessage', description: '<p/>' },
)

export type DisableLoggingMessage = Static<typeof DisableLoggingMessageSchema>

export const DisableSnapshotCopyMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the source cluster that you want to disable copying of snapshots to a destination region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
      }),
    ]),
  },
  { ref: 'DisableSnapshotCopyMessage', description: '<p/>' },
)

export type DisableSnapshotCopyMessage = Static<typeof DisableSnapshotCopyMessageSchema>

export const DisassociateDataShareConsumerMessageSchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the datashare to remove association for. ',
      }),
    ]),
    DisassociateEntireAccount: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies whether association for the datashare is removed from the entire account.',
        }),
      ]),
    ),
    ConsumerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the consumer that association for the datashare is removed from.',
        }),
      ]),
    ),
    ConsumerRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'From a datashare consumer account, removes association of a datashare from all the existing and future namespaces in the specified Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateDataShareConsumerMessage' },
)

export type DisassociateDataShareConsumerMessage = Static<
  typeof DisassociateDataShareConsumerMessageSchema
>

export const EnableLoggingMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster on which logging is to be started.</p> <p>Example: <code>examplecluster</code> </p>',
      }),
    ]),
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of an existing S3 bucket where the log files are to be stored.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same region as the cluster</p> </li> <li> <p>The cluster must have read bucket and put object permissions</p> </li> </ul>',
        }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The prefix applied to the log file names.</p> <p>Constraints:</p> <ul> <li> <p>Cannot exceed 512 characters</p> </li> <li> <p>Cannot contain spaces( ), double quotes ("), single quotes (\'), a backslash (\\), or control characters. The hexadecimal codes for invalid characters are: </p> <ul> <li> <p>x00 to x20</p> </li> <li> <p>x22</p> </li> <li> <p>x27</p> </li> <li> <p>x5c</p> </li> <li> <p>x7f or larger</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    LogDestinationType: Type.Optional(
      Type.Intersect([
        LogDestinationTypeSchema,
        Type.Any({
          description:
            'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
        }),
      ]),
    ),
    LogExports: Type.Optional(
      Type.Intersect([
        LogTypeListSchema,
        Type.Any({
          description:
            'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
        }),
      ]),
    ),
  },
  { ref: 'EnableLoggingMessage', description: '<p/>' },
)

export type EnableLoggingMessage = Static<typeof EnableLoggingMessageSchema>

export const EnableSnapshotCopyMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the source cluster to copy snapshots from.</p> <p>Constraints: Must be the valid name of an existing cluster that does not already have cross-region snapshot copy enabled.</p>',
      }),
    ]),
    DestinationRegion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The destination Amazon Web Services Region that you want to copy snapshots to.</p> <p>Constraints: Must be the name of a valid Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region">Regions and Endpoints</a> in the Amazon Web Services General Reference. </p>',
      }),
    ]),
    RetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days to retain automated snapshots in the destination region after they are copied from the source region.</p> <p>Default: 7.</p> <p>Constraints: Must be at least 1 and no more than 35.</p>',
        }),
      ]),
    ),
    SnapshotCopyGrantName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the snapshot copy grant to use when snapshots of an Amazon Web Services KMS-encrypted cluster are copied to the destination region.',
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days to retain newly copied snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        }),
      ]),
    ),
  },
  { ref: 'EnableSnapshotCopyMessage', description: '<p/>' },
)

export type EnableSnapshotCopyMessage = Static<typeof EnableSnapshotCopyMessageSchema>

export const GetClusterCredentialsMessageSchema = Type.Object(
  {
    DbUser: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of a database user. If a user name matching <code>DbUser</code> exists in the database, the temporary user credentials have the same permissions as the existing user. If <code>DbUser</code> doesn\'t exist in the database and <code>Autocreate</code> is <code>True</code>, a new user is created using the value for <code>DbUser</code> with PUBLIC permissions. If a database user matching the value for <code>DbUser</code> doesn\'t exist and <code>Autocreate</code> is <code>False</code>, then the command succeeds but the connection attempt will fail because the user doesn\'t exist in the database.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">CREATE USER</a> in the Amazon Redshift Database Developer Guide. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
      }),
    ]),
    DbName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of a database that <code>DbUser</code> is authorized to log on to. If <code>DbName</code> is not specified, <code>DbUser</code> can log on to any existing database.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier of the cluster that contains the database for which you are requesting credentials. This parameter is case sensitive.',
      }),
    ]),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of seconds until the returned temporary password expires.</p> <p>Constraint: minimum 900, maximum 3600.</p> <p>Default: 900</p>',
        }),
      ]),
    ),
    AutoCreate: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Create a database user with the name specified for the user named in <code>DbUser</code> if one does not exist.',
        }),
      ]),
    ),
    DbGroups: Type.Optional(
      Type.Intersect([
        DbGroupListSchema,
        Type.Any({
          description:
            '<p>A list of the names of existing database groups that the user named in <code>DbUser</code> will join for the current session, in addition to any group memberships for an existing user. If not specified, a new user is added only to PUBLIC.</p> <p>Database group name constraints</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetClusterCredentialsMessage',
    description: 'The request parameters to get cluster credentials.',
  },
)

export type GetClusterCredentialsMessage = Static<typeof GetClusterCredentialsMessageSchema>

export const GetClusterCredentialsWithIAMMessageSchema = Type.Object(
  {
    DbName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the database for which you are requesting credentials. If the database name is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. If the database name is not specified, access to all databases is allowed.',
        }),
      ]),
    ),
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier of the cluster that contains the database for which you are requesting credentials. ',
      }),
    ]),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of seconds until the returned temporary password expires.</p> <p>Range: 900-3600. Default: 900.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetClusterCredentialsWithIAMMessage' },
)

export type GetClusterCredentialsWithIAMMessage = Static<
  typeof GetClusterCredentialsWithIAMMessageSchema
>

export const ReservedNodeExchangeActionTypeSchema = Type.Union(
  [Type.Literal('restore-cluster'), Type.Literal('resize-cluster')],
  { ref: 'ReservedNodeExchangeActionType' },
)

export type ReservedNodeExchangeActionType = Static<typeof ReservedNodeExchangeActionTypeSchema>

export const GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = Type.Object(
  {
    ActionType: Type.Intersect([
      ReservedNodeExchangeActionTypeSchema,
      Type.Any({
        description:
          'The action type of the reserved-node configuration. The action type can be an exchange initiated from either a snapshot or a resize.',
      }),
    ]),
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the cluster that is the source for a reserved-node exchange.',
        }),
      ]),
    ),
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier for the snapshot that is the source for the reserved-node exchange.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservedNodeExchangeConfigurationOptionsInputMessage' },
)

export type GetReservedNodeExchangeConfigurationOptionsInputMessage = Static<
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessageSchema
>

export const GetReservedNodeExchangeOfferingsInputMessageSchema = Type.Object(
  {
    ReservedNodeId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A string representing the node identifier for the DC1 Reserved Node to be exchanged.',
      }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'An integer setting the maximum number of ReservedNodeOfferings to retrieve.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that indicates the starting point for the next set of ReservedNodeOfferings.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservedNodeExchangeOfferingsInputMessage', description: '<p/>' },
)

export type GetReservedNodeExchangeOfferingsInputMessage = Static<
  typeof GetReservedNodeExchangeOfferingsInputMessageSchema
>

export const ModifyAquaInputMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the cluster to be modified.' }),
    ]),
    AquaConfigurationStatus: Type.Optional(
      Type.Intersect([
        AquaConfigurationStatusSchema,
        Type.Any({
          description:
            'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
  },
  { ref: 'ModifyAquaInputMessage' },
)

export type ModifyAquaInputMessage = Static<typeof ModifyAquaInputMessageSchema>

export const ModifyAuthenticationProfileMessageSchema = Type.Object(
  {
    AuthenticationProfileName: Type.Intersect([
      AuthenticationProfileNameStringSchema,
      Type.Any({ description: 'The name of the authentication profile to replace.' }),
    ]),
    AuthenticationProfileContent: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The new content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      }),
    ]),
  },
  { ref: 'ModifyAuthenticationProfileMessage' },
)

export type ModifyAuthenticationProfileMessage = Static<
  typeof ModifyAuthenticationProfileMessageSchema
>

export const ModifyClusterDbRevisionMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of a cluster whose database revision you want to modify. </p> <p>Example: <code>examplecluster</code> </p>',
      }),
    ]),
    RevisionTarget: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the database revision. You can retrieve this value from the response to the <a>DescribeClusterDbRevisions</a> request.',
      }),
    ]),
  },
  { ref: 'ModifyClusterDbRevisionMessage' },
)

export type ModifyClusterDbRevisionMessage = Static<typeof ModifyClusterDbRevisionMessageSchema>

export const ModifyClusterIamRolesMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier of the cluster for which you want to associate or disassociate IAM roles.',
      }),
    ]),
    AddIamRoles: Type.Optional(
      Type.Intersect([
        IamRoleArnListSchema,
        Type.Any({
          description:
            'Zero or more IAM roles to associate with the cluster. The roles must be in their Amazon Resource Name (ARN) format. ',
        }),
      ]),
    ),
    RemoveIamRoles: Type.Optional(
      Type.Intersect([
        IamRoleArnListSchema,
        Type.Any({
          description: 'Zero or more IAM roles in ARN format to disassociate from the cluster. ',
        }),
      ]),
    ),
    DefaultIamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyClusterIamRolesMessage', description: '<p/>' },
)

export type ModifyClusterIamRolesMessage = Static<typeof ModifyClusterIamRolesMessageSchema>

export const ModifyClusterMaintenanceMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique identifier for the cluster.' }),
    ]),
    DeferMaintenance: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'A boolean indicating whether to enable the deferred maintenance window. ',
        }),
      ]),
    ),
    DeferMaintenanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the deferred maintenance window.' }),
      ]),
    ),
    DeferMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'A timestamp indicating the start time for the deferred maintenance window.',
        }),
      ]),
    ),
    DeferMaintenanceEndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
        }),
      ]),
    ),
    DeferMaintenanceDuration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
        }),
      ]),
    ),
  },
  { ref: 'ModifyClusterMaintenanceMessage' },
)

export type ModifyClusterMaintenanceMessage = Static<typeof ModifyClusterMaintenanceMessageSchema>

export const ModifyClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the cluster to be modified.</p> <p>Example: <code>examplecluster</code> </p>',
      }),
    ]),
    ClusterType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new cluster type.</p> <p>When you submit your cluster resize request, your existing cluster goes into a read-only mode. After Amazon Redshift provisions a new cluster based on your resize requirements, there will be outage for a period while the old cluster is deleted and your connection is switched to the new cluster. You can use <a>DescribeResize</a> to track the progress of the resize request. </p> <p>Valid Values: <code> multi-node | single-node </code> </p>',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new node type of the cluster. If you specify a new node type, you must also specify the number of nodes parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
        }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The new number of nodes of the cluster. If you specify a new number of nodes, you must also specify the node type parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: Integer greater than <code>0</code>.</p>',
        }),
      ]),
    ),
    ClusterSecurityGroups: Type.Optional(
      Type.Intersect([
        ClusterSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of cluster security groups to be authorized on this cluster. This change is asynchronously applied as soon as possible.</p> <p>Security groups currently associated with the cluster, and not in the list of groups to apply, will be revoked from the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            'A list of virtual private cloud (VPC) security groups to be associated with the cluster. This change is asynchronously applied as soon as possible.',
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new password for the cluster admin user. This change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response. </p> <note> <p>Operations never return the password, so this operation provides a way to regain access to the admin user for a cluster if the password is lost.</p> </note> <p>Default: Uses existing setting.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    ClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the cluster parameter group to apply to this cluster. This change is applied only after the cluster is rebooted. To reboot a cluster use <a>RebootCluster</a>. </p> <p>Default: Uses existing setting.</p> <p>Constraints: The cluster parameter group must be in the same parameter group family that matches the cluster version.</p>',
        }),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>If you decrease the automated snapshot retention period from its current value, existing automated snapshots that fall outside of the new retention period will be immediately deleted.</p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: Uses existing setting.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The default for number of days that a newly created manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. This value doesn't retroactively change the retention periods of existing manual snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>",
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range (in UTC) during which system maintenance can occur, if necessary. If system maintenance is necessary during the window, it may result in an outage.</p> <p>This maintenance window change is made immediately. If the new maintenance window indicates the current time, there must be at least 120 minutes between the current time and end of the window in order to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi, for example <code>wed:07:30-wed:08:00</code>.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes.</p>',
        }),
      ]),
    ),
    ClusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new version number of the Amazon Redshift engine to upgrade to.</p> <p>For major version upgrades, if a non-default cluster parameter group is currently in use, a new cluster parameter group in the cluster parameter group family for the new version must be specified. The new cluster parameter group can be the default for that cluster parameter group family. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Example: <code>1.0</code> </p>',
        }),
      ]),
    ),
    AllowVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, major version upgrades will be applied automatically to the cluster during the maintenance window. </p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
        }),
      ]),
    ),
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
        }),
      ]),
    ),
    NewClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The new identifier for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplecluster</code> </p>',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If <code>true</code>, the cluster can be accessed from a public network. Only clusters in VPCs can be set to be publicly available.',
        }),
      ]),
    ),
    ElasticIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the <code>PendingModifiedValues</code> for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.',
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>Indicates whether the cluster is encrypted. If the value is encrypted (true) and you provide a value for the <code>KmsKeyId</code> parameter, we encrypt the cluster with the provided <code>KmsKeyId</code>. If you don't provide a <code>KmsKeyId</code>, we encrypt with the default key. </p> <p>If the value is not encrypted (false), then the cluster is decrypted. </p>",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
        }),
      ]),
    ),
    AvailabilityZoneRelocation: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The option to initiate relocation for an Amazon Redshift cluster to the target Availability Zone.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The option to change the port of an Amazon Redshift cluster.' }),
      ]),
    ),
  },
  { ref: 'ModifyClusterMessage', description: '<p/>' },
)

export type ModifyClusterMessage = Static<typeof ModifyClusterMessageSchema>

export const ModifyClusterParameterGroupMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the parameter group to be modified.' }),
    ]),
    Parameters: Type.Intersect([
      ParametersListSchema,
      Type.Any({
        description:
          '<p>An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.</p> <p>For each parameter to be modified, you must supply at least the parameter name and parameter value; other name-value pairs of the parameter are optional.</p> <p>For the workload management (WLM) configuration, you must supply all the name-value pairs in the wlm_json_configuration parameter.</p>',
      }),
    ]),
  },
  {
    ref: 'ModifyClusterParameterGroupMessage',
    description: 'Describes a modify cluster parameter group operation. ',
  },
)

export type ModifyClusterParameterGroupMessage = Static<
  typeof ModifyClusterParameterGroupMessageSchema
>

export const ModifyClusterSnapshotMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the snapshot whose setting you want to modify.' }),
    ]),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>If the manual snapshot falls outside of the new retention period, you can specify the force option to immediately delete the snapshot.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        }),
      ]),
    ),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean option to override an exception if the retention period has already passed.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyClusterSnapshotMessage' },
)

export type ModifyClusterSnapshotMessage = Static<typeof ModifyClusterSnapshotMessageSchema>

export const ModifyClusterSnapshotScheduleMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A unique identifier for the cluster whose snapshot schedule you want to modify. ',
      }),
    ]),
    ScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique alphanumeric identifier for the schedule that you want to associate with the cluster.',
        }),
      ]),
    ),
    DisassociateSchedule: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A boolean to indicate whether to remove the assoiciation between the cluster and the schedule.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyClusterSnapshotScheduleMessage' },
)

export type ModifyClusterSnapshotScheduleMessage = Static<
  typeof ModifyClusterSnapshotScheduleMessageSchema
>

export const ModifyClusterSubnetGroupMessageSchema = Type.Object(
  {
    ClusterSubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the subnet group to be modified.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A text description of the subnet group to be modified.' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({
        description:
          'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
      }),
    ]),
  },
  { ref: 'ModifyClusterSubnetGroupMessage', description: '<p/>' },
)

export type ModifyClusterSubnetGroupMessage = Static<typeof ModifyClusterSubnetGroupMessageSchema>

export const ModifyEndpointAccessMessageSchema = Type.Object(
  {
    EndpointName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The endpoint to be modified.' }),
    ]),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            'The complete list of VPC security groups associated with the endpoint after the endpoint is modified.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyEndpointAccessMessage' },
)

export type ModifyEndpointAccessMessage = Static<typeof ModifyEndpointAccessMessageSchema>

export const ModifyEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the modified Amazon Redshift event notification subscription.',
      }),
    ]),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the SNS topic to be used by the event notification subscription.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
        }),
      ]),
    ),
    SourceIds: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A Boolean value indicating if the subscription is enabled. <code>true</code> indicates the subscription is enabled ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyEventSubscriptionMessage', description: '<p/>' },
)

export type ModifyEventSubscriptionMessage = Static<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyScheduledActionMessageSchema = Type.Object(
  {
    ScheduledActionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the scheduled action to modify. ' }),
    ]),
    TargetAction: Type.Optional(
      Type.Intersect([
        ScheduledActionTypeSchema,
        Type.Any({
          description:
            'A modified JSON format of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A modified schedule in either <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
        }),
      ]),
    ),
    IamRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A different IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>.',
        }),
      ]),
    ),
    ScheduledActionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A modified description of the scheduled action. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'A modified start time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'A modified end time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        }),
      ]),
    ),
    Enable: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A modified enable flag of the scheduled action. If true, the scheduled action is active. If false, the scheduled action is disabled. ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyScheduledActionMessage' },
)

export type ModifyScheduledActionMessage = Static<typeof ModifyScheduledActionMessageSchema>

export const ModifySnapshotCopyRetentionPeriodMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the cluster for which you want to change the retention period for either automated or manual snapshots that are copied to a destination Amazon Web Services Region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
      }),
    ]),
    RetentionPeriod: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The number of days to retain automated snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region.</p> <p>By default, this only changes the retention period of copied automated snapshots. </p> <p>If you decrease the retention period for automated snapshots that are copied to a destination Amazon Web Services Region, Amazon Redshift deletes any existing automated snapshots that were copied to the destination Amazon Web Services Region and that fall outside of the new retention period.</p> <p>Constraints: Must be at least 1 and no more than 35 for automated snapshots. </p> <p>If you specify the <code>manual</code> option, only newly copied manual snapshots will have the new retention period. </p> <p>If you specify the value of -1 newly copied manual snapshots are retained indefinitely.</p> <p>Constraints: The number of days must be either -1 or an integer between 1 and 3,653 for manual snapshots.</p>',
      }),
    ]),
    Manual: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.',
        }),
      ]),
    ),
  },
  { ref: 'ModifySnapshotCopyRetentionPeriodMessage', description: '<p/>' },
)

export type ModifySnapshotCopyRetentionPeriodMessage = Static<
  typeof ModifySnapshotCopyRetentionPeriodMessageSchema
>

export const ModifySnapshotScheduleMessageSchema = Type.Object(
  {
    ScheduleIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique alphanumeric identifier of the schedule to modify.' }),
    ]),
    ScheduleDefinitions: Type.Intersect([
      ScheduleDefinitionListSchema,
      Type.Any({
        description:
          'An updated list of schedule definitions. A schedule definition is made up of schedule expressions, for example, "cron(30 12 *)" or "rate(12 hours)".',
      }),
    ]),
  },
  { ref: 'ModifySnapshotScheduleMessage' },
)

export type ModifySnapshotScheduleMessage = Static<typeof ModifySnapshotScheduleMessageSchema>

export const ModifyUsageLimitMessageSchema = Type.Object(
  {
    UsageLimitId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the usage limit to modify.' }),
    ]),
    Amount: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The new limit amount. For more information about this parameter, see <a>UsageLimit</a>. ',
        }),
      ]),
    ),
    BreachAction: Type.Optional(
      Type.Intersect([
        UsageLimitBreachActionSchema,
        Type.Any({
          description:
            'The new action that Amazon Redshift takes when the limit is reached. For more information about this parameter, see <a>UsageLimit</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyUsageLimitMessage' },
)

export type ModifyUsageLimitMessage = Static<typeof ModifyUsageLimitMessageSchema>

export const PartnerIntegrationInputMessageSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      PartnerIntegrationAccountIdSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
    ]),
    ClusterIdentifier: Type.Intersect([
      PartnerIntegrationClusterIdentifierSchema,
      Type.Any({
        description: 'The cluster identifier of the cluster that receives data from the partner.',
      }),
    ]),
    DatabaseName: Type.Intersect([
      PartnerIntegrationDatabaseNameSchema,
      Type.Any({ description: 'The name of the database that receives data from the partner.' }),
    ]),
    PartnerName: Type.Intersect([
      PartnerIntegrationPartnerNameSchema,
      Type.Any({ description: 'The name of the partner that is authorized to send data.' }),
    ]),
  },
  { ref: 'PartnerIntegrationInputMessage' },
)

export type PartnerIntegrationInputMessage = Static<typeof PartnerIntegrationInputMessageSchema>

export const PurchaseReservedNodeOfferingMessageSchema = Type.Object(
  {
    ReservedNodeOfferingId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The unique identifier of the reserved node offering you want to purchase.',
      }),
    ]),
    NodeCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of reserved nodes that you want to purchase.</p> <p>Default: <code>1</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'PurchaseReservedNodeOfferingMessage', description: '<p/>' },
)

export type PurchaseReservedNodeOfferingMessage = Static<
  typeof PurchaseReservedNodeOfferingMessageSchema
>

export const RebootClusterMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The cluster identifier.' }),
    ]),
  },
  { ref: 'RebootClusterMessage', description: '<p/>' },
)

export type RebootClusterMessage = Static<typeof RebootClusterMessageSchema>

export const RejectDataShareMessageSchema = Type.Object(
  {
    DataShareArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the datashare to reject.' }),
    ]),
  },
  { ref: 'RejectDataShareMessage' },
)

export type RejectDataShareMessage = Static<typeof RejectDataShareMessageSchema>

export const ResetClusterParameterGroupMessageSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster parameter group to be reset.' }),
    ]),
    ResetAllParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, all parameters in the specified parameter group will be reset to their default values. </p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersListSchema,
        Type.Any({
          description:
            '<p>An array of names of parameters to be reset. If <i>ResetAllParameters</i> option is not used, then at least one parameter name must be supplied. </p> <p>Constraints: A maximum of 20 parameters can be reset in a single request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ResetClusterParameterGroupMessage', description: '<p/>' },
)

export type ResetClusterParameterGroupMessage = Static<
  typeof ResetClusterParameterGroupMessageSchema
>

export const RestoreFromClusterSnapshotMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The identifier of the cluster that will be created from restoring the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
      }),
    ]),
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive. You must specify this parameter or <code>snapshotArn</code>, but not both.</p> <p>Example: <code>my-snapshot-id</code> </p>",
        }),
      ]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to restore from a cluster. You must specify this parameter or <code>snapshotIdentifier</code>, but not both.',
        }),
      ]),
    ),
    SnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The port number on which the cluster accepts connections.</p> <p>Default: The same port as the original cluster.</p> <p>Constraints: Must be between <code>1115</code> and <code>65535</code>.</p>',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon EC2 Availability Zone in which to restore the cluster.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Example: <code>us-east-2a</code> </p>',
        }),
      ]),
    ),
    AllowVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. </p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    ClusterSubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the subnet group where you want to cluster restored.</p> <p>A snapshot of cluster in VPC can be restored only in VPC. Therefore, you must provide subnet group name where you want the cluster restored.</p>',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'If <code>true</code>, the cluster can be accessed from a public network. ',
        }),
      ]),
    ),
    OwnerAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
        }),
      ]),
    ),
    HsmClientCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
        }),
      ]),
    ),
    HsmConfigurationIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
        }),
      ]),
    ),
    ElasticIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Elastic IP (EIP) address for the cluster. Don't specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on.",
        }),
      ]),
    ),
    ClusterParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    ClusterSecurityGroups: Type.Optional(
      Type.Intersect([
        ClusterSecurityGroupNameListSchema,
        Type.Any({
          description:
            '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p> <p>Cluster security groups only apply to clusters outside of VPCs.</p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p> <p>VPC security groups only apply to clusters in VPCs.</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: The value selected for the cluster from which the snapshot was taken. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide. </p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: The value selected for the cluster from which the snapshot was taken.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
        }),
      ]),
    ),
    ManualSnapshotRetentionPeriod: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key ID of the encryption key that encrypts data in the cluster restored from a shared snapshot. You can also provide the key ID when you restore from an unencrypted snapshot to an encrypted cluster in the same account. Additionally, you can specify a new KMS key ID when you restore from an encrypted snapshot in the same account in order to change it. In that case, the restored cluster is encrypted with the new KMS key ID.',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The node type that the restored cluster will be provisioned with.</p> <p>Default: The node type of the cluster from which the snapshot was taken. You can modify this if you are using any DS node type. In that case, you can choose to restore into another DS node type of the same size. For example, you can restore ds1.8xlarge into ds2.8xlarge, or ds1.xlarge into ds2.xlarge. If you have a DC instance type, you must restore into that same instance type and size. In other words, you can only restore a dc1.large instance type into another dc1.large instance type or dc2.large instance type. You can\'t restore dc1.8xlarge to dc2.8xlarge. First restore to a dc1.8xlarge cluster, then resize to a dc2.8large cluster. For more information about node types, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-about-clusters-and-nodes"> About Clusters and Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
        }),
      ]),
    ),
    EnhancedVpcRouting: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
        }),
      ]),
    ),
    AdditionalInfo: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved.' })]),
    ),
    IamRoles: Type.Optional(
      Type.Intersect([
        IamRoleArnListSchema,
        Type.Any({
          description:
            '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
        }),
      ]),
    ),
    MaintenanceTrackName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the maintenance track for the restored cluster. When you take a snapshot, the snapshot inherits the <code>MaintenanceTrack</code> value from the cluster. The snapshot might be on a different track than the cluster that was the source for the snapshot. For example, suppose that you take a snapshot of a cluster that is on the current track and then change the cluster to be on the trailing track. In this case, the snapshot and the source cluster are on different tracks.',
        }),
      ]),
    ),
    SnapshotScheduleIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the snapshot schedule.' }),
      ]),
    ),
    NumberOfNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of nodes specified when provisioning the restored cluster.',
        }),
      ]),
    ),
    AvailabilityZoneRelocation: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is restored.',
        }),
      ]),
    ),
    AquaConfigurationStatus: Type.Optional(
      Type.Intersect([
        AquaConfigurationStatusSchema,
        Type.Any({
          description:
            'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        }),
      ]),
    ),
    DefaultIamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified while it was restored from a snapshot.',
        }),
      ]),
    ),
    ReservedNodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the target reserved node offering.' }),
      ]),
    ),
    TargetReservedNodeOfferingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the target reserved node offering.' }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Enables support for restoring an unencrypted snapshot to a cluster encrypted with Key Management Service (KMS) and a customer managed key.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreFromClusterSnapshotMessage', description: '<p/>' },
)

export type RestoreFromClusterSnapshotMessage = Static<
  typeof RestoreFromClusterSnapshotMessageSchema
>

export const RestoreTableFromClusterSnapshotMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier of the Amazon Redshift cluster to restore the table to.',
      }),
    ]),
    SnapshotIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the snapshot to restore the table from. This snapshot must have been created from the Amazon Redshift cluster specified by the <code>ClusterIdentifier</code> parameter.',
      }),
    ]),
    SourceDatabaseName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the source database that contains the table to restore from.',
      }),
    ]),
    SourceSchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the source schema that contains the table to restore from. If you do not specify a <code>SourceSchemaName</code> value, the default is <code>public</code>.',
        }),
      ]),
    ),
    SourceTableName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the source table to restore from.' }),
    ]),
    TargetDatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the database to restore the table to.' }),
      ]),
    ),
    TargetSchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the schema to restore the table to.' }),
      ]),
    ),
    NewTableName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the table to create as a result of the current request.',
      }),
    ]),
    EnableCaseSensitiveIdentifier: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Indicates whether name identifiers for database, schema, and table are case sensitive. If <code>true</code>, the names are case sensitive. If <code>false</code> (default), the names are not case sensitive.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreTableFromClusterSnapshotMessage', description: '<p/>' },
)

export type RestoreTableFromClusterSnapshotMessage = Static<
  typeof RestoreTableFromClusterSnapshotMessageSchema
>

export const RevokeClusterSecurityGroupIngressMessageSchema = Type.Object(
  {
    ClusterSecurityGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the security Group from which to revoke the ingress rule.',
      }),
    ]),
    CIDRIP: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP range for which to revoke access. This range must be a valid Classless Inter-Domain Routing (CIDR) block of IP addresses. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code> and <code>EC2SecurityGroupOwnerId</code> cannot be provided. ',
        }),
      ]),
    ),
    EC2SecurityGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the EC2 Security Group whose access is to be revoked. If <code>EC2SecurityGroupName</code> is specified, <code>EC2SecurityGroupOwnerId</code> must also be provided and <code>CIDRIP</code> cannot be provided. ',
        }),
      ]),
    ),
    EC2SecurityGroupOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account number of the owner of the security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID is not an acceptable value. If <code>EC2SecurityGroupOwnerId</code> is specified, <code>EC2SecurityGroupName</code> must also be provided. and <code>CIDRIP</code> cannot be provided. </p> <p>Example: <code>111122223333</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'RevokeClusterSecurityGroupIngressMessage', description: '<p/>' },
)

export type RevokeClusterSecurityGroupIngressMessage = Static<
  typeof RevokeClusterSecurityGroupIngressMessageSchema
>

export const RevokeEndpointAccessMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster to revoke access from.' }),
      ]),
    ),
    Account: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID whose access is to be revoked.',
        }),
      ]),
    ),
    VpcIds: Type.Optional(
      Type.Intersect([
        VpcIdentifierListSchema,
        Type.Any({
          description:
            'The virtual private cloud (VPC) identifiers for which access is to be revoked.',
        }),
      ]),
    ),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.',
        }),
      ]),
    ),
  },
  { ref: 'RevokeEndpointAccessMessage' },
)

export type RevokeEndpointAccessMessage = Static<typeof RevokeEndpointAccessMessageSchema>

export const RevokeSnapshotAccessMessageSchema = Type.Object(
  {
    SnapshotIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of the snapshot that the account can no longer access.',
        }),
      ]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to revoke access.',
        }),
      ]),
    ),
    SnapshotClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
        }),
      ]),
    ),
    AccountWithRestoreAccess: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the Amazon Web Services account that can no longer restore the specified snapshot.',
      }),
    ]),
  },
  { ref: 'RevokeSnapshotAccessMessage', description: '<p/>' },
)

export type RevokeSnapshotAccessMessage = Static<typeof RevokeSnapshotAccessMessageSchema>

export const RotateEncryptionKeyMessageSchema = Type.Object(
  {
    ClusterIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier of the cluster that you want to rotate the encryption keys for.</p> <p>Constraints: Must be the name of valid cluster that has encryption enabled.</p>',
      }),
    ]),
  },
  { ref: 'RotateEncryptionKeyMessage', description: '<p/>' },
)

export type RotateEncryptionKeyMessage = Static<typeof RotateEncryptionKeyMessageSchema>

export const UpdatePartnerStatusInputMessageSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      PartnerIntegrationAccountIdSchema,
      Type.Any({ description: 'The Amazon Web Services account ID that owns the cluster.' }),
    ]),
    ClusterIdentifier: Type.Intersect([
      PartnerIntegrationClusterIdentifierSchema,
      Type.Any({
        description:
          'The cluster identifier of the cluster whose partner integration status is being updated.',
      }),
    ]),
    DatabaseName: Type.Intersect([
      PartnerIntegrationDatabaseNameSchema,
      Type.Any({
        description: 'The name of the database whose partner integration status is being updated.',
      }),
    ]),
    PartnerName: Type.Intersect([
      PartnerIntegrationPartnerNameSchema,
      Type.Any({
        description: 'The name of the partner whose integration status is being updated.',
      }),
    ]),
    Status: Type.Intersect([
      PartnerIntegrationStatusSchema,
      Type.Any({ description: 'The value of the updated status.' }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        PartnerIntegrationStatusMessageSchema,
        Type.Any({ description: 'The status message provided by the partner.' }),
      ]),
    ),
  },
  { ref: 'UpdatePartnerStatusInputMessage' },
)

export type UpdatePartnerStatusInputMessage = Static<typeof UpdatePartnerStatusInputMessageSchema>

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
