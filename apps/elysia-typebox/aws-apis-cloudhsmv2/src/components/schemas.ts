import { t } from 'elysia'

export const TimestampSchema = t.Date()

export const RegionSchema = t.String({
  pattern: '[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d',
})

export const BackupIdSchema = t.String({ pattern: 'backup-[2-7a-zA-Z]{11,16}' })

export const ClusterIdSchema = t.String({ pattern: 'cluster-[2-7a-zA-Z]{11,16}' })

export const DestinationBackupSchema = t.Object(
  {
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    SourceBackup: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    SourceCluster: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the backup that will be copied and created by the <a>CopyBackupToRegion</a> operation.',
  },
)

export const CopyBackupToRegionResponseSchema = t.Object({
  DestinationBackup: t.Optional(t.Intersect([DestinationBackupSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Contains a tag. A tag is a key-value pair.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const CopyBackupToRegionRequestSchema = t.Object(
  {
    DestinationRegion: t.Intersect([RegionSchema, t.Unknown()]),
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CopyBackupToRegionRequest' },
)

export const CloudHsmAccessDeniedExceptionSchema = t.Unknown()

export const CloudHsmInternalFailureExceptionSchema = t.Unknown()

export const CloudHsmInvalidRequestExceptionSchema = t.Unknown()

export const CloudHsmResourceNotFoundExceptionSchema = t.Unknown()

export const CloudHsmServiceExceptionSchema = t.Unknown()

export const CloudHsmTagExceptionSchema = t.Unknown()

export const BackupPolicySchema = t.Literal('DEFAULT')

export const BackupRetentionTypeSchema = t.Literal('DAYS')

export const BackupRetentionValueSchema = t.String({
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 3,
})

export const BackupRetentionPolicySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([BackupRetentionTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([BackupRetentionValueSchema, t.Unknown()])),
  },
  { description: 'A policy that defines the number of days to retain backups.' },
)

export const ExternalAzSchema = t.String({
  pattern: '[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d[a-z]',
})

export const SubnetIdSchema = t.String({ pattern: 'subnet-[0-9a-fA-F]{8,17}' })

export const EniIdSchema = t.String({ pattern: 'eni-[0-9a-fA-F]{8,17}' })

export const IpAddressSchema = t.String({ pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}' })

export const HsmIdSchema = t.String({ pattern: 'hsm-[2-7a-zA-Z]{11,16}' })

export const HsmStateSchema = t.UnionEnum(
  ['CREATE_IN_PROGRESS', 'ACTIVE', 'DEGRADED', 'DELETE_IN_PROGRESS', 'DELETED'],
  { default: undefined },
)

export const StringSchema = t.String()

export const HsmSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([ExternalAzSchema, t.Unknown()])),
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    EniId: t.Optional(t.Intersect([EniIdSchema, t.Unknown()])),
    EniIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    HsmId: t.Intersect([HsmIdSchema, t.Unknown()]),
    State: t.Optional(t.Intersect([HsmStateSchema, t.Unknown()])),
    StateMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a hardware security module (HSM) in an AWS CloudHSM cluster.',
  },
)

export const HsmsSchema = t.Array(HsmSchema)

export const HsmTypeSchema = t.String({ pattern: '(hsm1\\.medium)' })

export const PreCoPasswordSchema = t.String({ minLength: 7, maxLength: 32 })

export const SecurityGroupSchema = t.String({ pattern: 'sg-[0-9a-fA-F]{8,17}' })

export const ClusterStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'UNINITIALIZED',
    'INITIALIZE_IN_PROGRESS',
    'INITIALIZED',
    'ACTIVE',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DEGRADED',
  ],
  { default: undefined },
)

export const StateMessageSchema = t.String({ pattern: '.*', maxLength: 300 })

export const ExternalSubnetMappingSchema = t.Record(t.String(), SubnetIdSchema)

export const VpcIdSchema = t.String({ pattern: 'vpc-[0-9a-fA-F]' })

export const CertSchema = t.String({ pattern: '[a-zA-Z0-9+-/=\\s]*', maxLength: 5000 })

export const CertificatesSchema = t.Object(
  {
    ClusterCsr: t.Optional(t.Intersect([CertSchema, t.Unknown()])),
    HsmCertificate: t.Optional(t.Intersect([CertSchema, t.Unknown()])),
    AwsHardwareCertificate: t.Optional(t.Intersect([CertSchema, t.Unknown()])),
    ManufacturerHardwareCertificate: t.Optional(t.Intersect([CertSchema, t.Unknown()])),
    ClusterCertificate: t.Optional(t.Intersect([CertSchema, t.Unknown()])),
  },
  { description: 'Contains one or more certificates or a certificate signing request (CSR).' },
)

export const ClusterSchema = t.Object(
  {
    BackupPolicy: t.Optional(t.Intersect([BackupPolicySchema, t.Unknown()])),
    BackupRetentionPolicy: t.Optional(t.Intersect([BackupRetentionPolicySchema, t.Unknown()])),
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Hsms: t.Optional(t.Intersect([HsmsSchema, t.Unknown()])),
    HsmType: t.Optional(t.Intersect([HsmTypeSchema, t.Unknown()])),
    PreCoPassword: t.Optional(t.Intersect([PreCoPasswordSchema, t.Unknown()])),
    SecurityGroup: t.Optional(t.Intersect([SecurityGroupSchema, t.Unknown()])),
    SourceBackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
    StateMessage: t.Optional(t.Intersect([StateMessageSchema, t.Unknown()])),
    SubnetMapping: t.Optional(t.Intersect([ExternalSubnetMappingSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificatesSchema, t.Unknown()])),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Contains information about an AWS CloudHSM cluster.' },
)

export const CreateClusterResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 10 })

export const CreateClusterRequestSchema = t.Object(
  {
    BackupRetentionPolicy: t.Optional(t.Intersect([BackupRetentionPolicySchema, t.Unknown()])),
    HsmType: t.Intersect([HsmTypeSchema, t.Unknown()]),
    SourceBackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateClusterRequest' },
)

export const CreateHsmResponseSchema = t.Object({
  Hsm: t.Optional(t.Intersect([HsmSchema, t.Unknown()])),
})

export const CreateHsmRequestSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    AvailabilityZone: t.Intersect([ExternalAzSchema, t.Unknown()]),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
  },
  { title: 'CreateHsmRequest' },
)

export const BackupStateSchema = t.UnionEnum(
  ['CREATE_IN_PROGRESS', 'READY', 'DELETED', 'PENDING_DELETION'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const BackupSchema = t.Object(
  {
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    BackupState: t.Optional(t.Intersect([BackupStateSchema, t.Unknown()])),
    ClusterId: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CopyTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NeverExpires: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    SourceBackup: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    SourceCluster: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
    DeleteTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a backup of an AWS CloudHSM cluster. All backup objects contain the <code>BackupId</code>, <code>BackupState</code>, <code>ClusterId</code>, and <code>CreateTimestamp</code> parameters. Backups that were copied into a destination region additionally contain the <code>CopyTimestamp</code>, <code>SourceBackup</code>, <code>SourceCluster</code>, and <code>SourceRegion</code> parameters. A backup that is pending deletion will include the <code>DeleteTimestamp</code> parameter.',
  },
)

export const DeleteBackupResponseSchema = t.Object({
  Backup: t.Optional(t.Intersect([BackupSchema, t.Unknown()])),
})

export const DeleteBackupRequestSchema = t.Object(
  { BackupId: t.Intersect([BackupIdSchema, t.Unknown()]) },
  { title: 'DeleteBackupRequest' },
)

export const DeleteClusterResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const DeleteClusterRequestSchema = t.Object(
  { ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]) },
  { title: 'DeleteClusterRequest' },
)

export const DeleteHsmResponseSchema = t.Object({
  HsmId: t.Optional(t.Intersect([HsmIdSchema, t.Unknown()])),
})

export const DeleteHsmRequestSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    HsmId: t.Optional(t.Intersect([HsmIdSchema, t.Unknown()])),
    EniId: t.Optional(t.Intersect([EniIdSchema, t.Unknown()])),
    EniIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
  },
  { title: 'DeleteHsmRequest' },
)

export const BackupsSchema = t.Array(BackupSchema)

export const NextTokenSchema = t.String({ pattern: '.*', maxLength: 256 })

export const DescribeBackupsResponseSchema = t.Object({
  Backups: t.Optional(t.Intersect([BackupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BackupsMaxSizeSchema = t.Integer({ minimum: 1, maximum: 50 })

export const StringsSchema = t.Array(StringSchema)

export const FiltersSchema = t.Record(t.String(), StringsSchema)

export const DescribeBackupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BackupsMaxSizeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    SortAscending: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DescribeBackupsRequest' },
)

export const ClustersSchema = t.Array(ClusterSchema)

export const DescribeClustersResponseSchema = t.Object({
  Clusters: t.Optional(t.Intersect([ClustersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ClustersMaxSizeSchema = t.Integer({ minimum: 1, maximum: 25 })

export const DescribeClustersRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ClustersMaxSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeClustersRequest' },
)

export const InitializeClusterResponseSchema = t.Object({
  State: t.Optional(t.Intersect([ClusterStateSchema, t.Unknown()])),
  StateMessage: t.Optional(t.Intersect([StateMessageSchema, t.Unknown()])),
})

export const InitializeClusterRequestSchema = t.Object(
  {
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
    SignedCert: t.Intersect([CertSchema, t.Unknown()]),
    TrustAnchor: t.Intersect([CertSchema, t.Unknown()]),
  },
  { title: 'InitializeClusterRequest' },
)

export const ListTagsResponseSchema = t.Object({
  TagList: t.Intersect([TagListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceIdSchema = t.String({ pattern: '(?:cluster|backup)-[2-7a-zA-Z]{11,16}' })

export const MaxSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListTagsRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSizeSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest' },
)

export const ModifyBackupAttributesResponseSchema = t.Object({ Backup: t.Optional(BackupSchema) })

export const ModifyBackupAttributesRequestSchema = t.Object(
  {
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    NeverExpires: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'ModifyBackupAttributesRequest' },
)

export const ModifyClusterResponseSchema = t.Object({ Cluster: t.Optional(ClusterSchema) })

export const ModifyClusterRequestSchema = t.Object(
  {
    BackupRetentionPolicy: t.Intersect([BackupRetentionPolicySchema, t.Unknown()]),
    ClusterId: t.Intersect([ClusterIdSchema, t.Unknown()]),
  },
  { title: 'ModifyClusterRequest' },
)

export const RestoreBackupResponseSchema = t.Object({
  Backup: t.Optional(t.Intersect([BackupSchema, t.Unknown()])),
})

export const RestoreBackupRequestSchema = t.Object(
  { BackupId: t.Intersect([BackupIdSchema, t.Unknown()]) },
  { title: 'RestoreBackupRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagList: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagKeyList: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const FieldSchema = t.String({ pattern: '[a-zA-Z0-9_-]+' })
