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

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d',
})

export type Region = Static<typeof RegionSchema>

export const BackupIdSchema = Type.String({ ref: 'BackupId', pattern: 'backup-[2-7a-zA-Z]{11,16}' })

export type BackupId = Static<typeof BackupIdSchema>

export const ClusterIdSchema = Type.String({
  ref: 'ClusterId',
  pattern: 'cluster-[2-7a-zA-Z]{11,16}',
})

export type ClusterId = Static<typeof ClusterIdSchema>

export const DestinationBackupSchema = Type.Object(
  {
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when both the source backup was created.' }),
      ]),
    ),
    SourceRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The AWS region that contains the source backup from which the new backup was copied.',
        }),
      ]),
    ),
    SourceBackup: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the source backup from which the new backup was copied.',
        }),
      ]),
    ),
    SourceCluster: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationBackup',
    description:
      'Contains information about the backup that will be copied and created by the <a>CopyBackupToRegion</a> operation.',
  },
)

export type DestinationBackup = Static<typeof DestinationBackupSchema>

export const CopyBackupToRegionResponseSchema = Type.Object(
  {
    DestinationBackup: Type.Optional(
      Type.Intersect([
        DestinationBackupSchema,
        Type.Any({
          description:
            '<p>Information on the backup that will be copied to the destination region, including CreateTimestamp, SourceBackup, SourceCluster, and Source Region. CreateTimestamp of the destination backup will be the same as that of the source backup.</p> <p>You will need to use the <code>sourceBackupID</code> returned in this operation to use the <a>DescribeBackups</a> operation on the backup that will be copied to the destination region.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CopyBackupToRegionResponse' },
)

export type CopyBackupToRegionResponse = Static<typeof CopyBackupToRegionResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  { ref: 'Tag', description: 'Contains a tag. A tag is a key-value pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const CopyBackupToRegionRequestSchema = Type.Object(
  {
    DestinationRegion: Type.Intersect([
      RegionSchema,
      Type.Any({
        description: 'The AWS region that will contain your copied CloudHSM cluster backup.',
      }),
    ]),
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({
        description: 'The ID of the backup that will be copied to the destination region. ',
      }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to apply to the destination backup during creation. If you specify tags, only these tags will be applied to the destination backup. If you do not specify tags, the service copies tags from the source backup to the destination backup.',
        }),
      ]),
    ),
  },
  { ref: 'CopyBackupToRegionRequest' },
)

export type CopyBackupToRegionRequest = Static<typeof CopyBackupToRegionRequestSchema>

export const CloudHsmAccessDeniedExceptionSchema = Type.Any({
  ref: 'CloudHsmAccessDeniedException',
})

export type CloudHsmAccessDeniedException = Static<typeof CloudHsmAccessDeniedExceptionSchema>

export const CloudHsmInternalFailureExceptionSchema = Type.Any({
  ref: 'CloudHsmInternalFailureException',
})

export type CloudHsmInternalFailureException = Static<typeof CloudHsmInternalFailureExceptionSchema>

export const CloudHsmInvalidRequestExceptionSchema = Type.Any({
  ref: 'CloudHsmInvalidRequestException',
})

export type CloudHsmInvalidRequestException = Static<typeof CloudHsmInvalidRequestExceptionSchema>

export const CloudHsmResourceNotFoundExceptionSchema = Type.Any({
  ref: 'CloudHsmResourceNotFoundException',
})

export type CloudHsmResourceNotFoundException = Static<
  typeof CloudHsmResourceNotFoundExceptionSchema
>

export const CloudHsmServiceExceptionSchema = Type.Any({ ref: 'CloudHsmServiceException' })

export type CloudHsmServiceException = Static<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmTagExceptionSchema = Type.Any({ ref: 'CloudHsmTagException' })

export type CloudHsmTagException = Static<typeof CloudHsmTagExceptionSchema>

export const BackupPolicySchema = Type.Literal('DEFAULT', { ref: 'BackupPolicy' })

export type BackupPolicy = Static<typeof BackupPolicySchema>

export const BackupRetentionTypeSchema = Type.Literal('DAYS', { ref: 'BackupRetentionType' })

export type BackupRetentionType = Static<typeof BackupRetentionTypeSchema>

export const BackupRetentionValueSchema = Type.String({
  ref: 'BackupRetentionValue',
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 3,
})

export type BackupRetentionValue = Static<typeof BackupRetentionValueSchema>

export const BackupRetentionPolicySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        BackupRetentionTypeSchema,
        Type.Any({
          description:
            'The type of backup retention policy. For the <code>DAYS</code> type, the value is the number of days to retain backups.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        BackupRetentionValueSchema,
        Type.Any({ description: 'Use a value between 7 - 379.' }),
      ]),
    ),
  },
  {
    ref: 'BackupRetentionPolicy',
    description: 'A policy that defines the number of days to retain backups.',
  },
)

export type BackupRetentionPolicy = Static<typeof BackupRetentionPolicySchema>

export const ExternalAzSchema = Type.String({
  ref: 'ExternalAz',
  pattern: '[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\\d[a-z]',
})

export type ExternalAz = Static<typeof ExternalAzSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId', pattern: 'subnet-[0-9a-fA-F]{8,17}' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const EniIdSchema = Type.String({ ref: 'EniId', pattern: 'eni-[0-9a-fA-F]{8,17}' })

export type EniId = Static<typeof EniIdSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}',
})

export type IpAddress = Static<typeof IpAddressSchema>

export const HsmIdSchema = Type.String({ ref: 'HsmId', pattern: 'hsm-[2-7a-zA-Z]{11,16}' })

export type HsmId = Static<typeof HsmIdSchema>

export const HsmStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('ACTIVE'),
    Type.Literal('DEGRADED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
  ],
  { ref: 'HsmState' },
)

export type HsmState = Static<typeof HsmStateSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const HsmSchema = Type.Object(
  {
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        ExternalAzSchema,
        Type.Any({ description: 'The Availability Zone that contains the HSM.' }),
      ]),
    ),
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The identifier (ID) of the cluster that contains the HSM.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description: "The subnet that contains the HSM's elastic network interface (ENI).",
        }),
      ]),
    ),
    EniId: Type.Optional(
      Type.Intersect([
        EniIdSchema,
        Type.Any({
          description: "The identifier (ID) of the HSM's elastic network interface (ENI).",
        }),
      ]),
    ),
    EniIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: "The IP address of the HSM's elastic network interface (ENI)." }),
      ]),
    ),
    HsmId: Type.Intersect([HsmIdSchema, Type.Any({ description: "The HSM's identifier (ID)." })]),
    State: Type.Optional(
      Type.Intersect([HsmStateSchema, Type.Any({ description: "The HSM's state." })]),
    ),
    StateMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "A description of the HSM's state." }),
      ]),
    ),
  },
  {
    ref: 'Hsm',
    description:
      'Contains information about a hardware security module (HSM) in an AWS CloudHSM cluster.',
  },
)

export type Hsm = Static<typeof HsmSchema>

export const HsmsSchema = Type.Array(HsmSchema, { ref: 'Hsms' })

export type Hsms = Static<typeof HsmsSchema>

export const HsmTypeSchema = Type.String({ ref: 'HsmType', pattern: '(hsm1\\.medium)' })

export type HsmType = Static<typeof HsmTypeSchema>

export const PreCoPasswordSchema = Type.String({
  ref: 'PreCoPassword',
  minLength: 7,
  maxLength: 32,
})

export type PreCoPassword = Static<typeof PreCoPasswordSchema>

export const SecurityGroupSchema = Type.String({
  ref: 'SecurityGroup',
  pattern: 'sg-[0-9a-fA-F]{8,17}',
})

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const ClusterStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('UNINITIALIZED'),
    Type.Literal('INITIALIZE_IN_PROGRESS'),
    Type.Literal('INITIALIZED'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('DEGRADED'),
  ],
  { ref: 'ClusterState' },
)

export type ClusterState = Static<typeof ClusterStateSchema>

export const StateMessageSchema = Type.String({
  ref: 'StateMessage',
  pattern: '.*',
  maxLength: 300,
})

export type StateMessage = Static<typeof StateMessageSchema>

export const ExternalSubnetMappingSchema = Type.Record(Type.String(), SubnetIdSchema, {
  ref: 'ExternalSubnetMapping',
})

export type ExternalSubnetMapping = Static<typeof ExternalSubnetMappingSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId', pattern: 'vpc-[0-9a-fA-F]' })

export type VpcId = Static<typeof VpcIdSchema>

export const CertSchema = Type.String({
  ref: 'Cert',
  pattern: '[a-zA-Z0-9+-/=\\s]*',
  maxLength: 5000,
})

export type Cert = Static<typeof CertSchema>

export const CertificatesSchema = Type.Object(
  {
    ClusterCsr: Type.Optional(
      Type.Intersect([
        CertSchema,
        Type.Any({
          description:
            "The cluster's certificate signing request (CSR). The CSR exists only when the cluster's state is <code>UNINITIALIZED</code>.",
        }),
      ]),
    ),
    HsmCertificate: Type.Optional(
      Type.Intersect([
        CertSchema,
        Type.Any({ description: 'The HSM certificate issued (signed) by the HSM hardware.' }),
      ]),
    ),
    AwsHardwareCertificate: Type.Optional(
      Type.Intersect([
        CertSchema,
        Type.Any({ description: 'The HSM hardware certificate issued (signed) by AWS CloudHSM.' }),
      ]),
    ),
    ManufacturerHardwareCertificate: Type.Optional(
      Type.Intersect([
        CertSchema,
        Type.Any({
          description: 'The HSM hardware certificate issued (signed) by the hardware manufacturer.',
        }),
      ]),
    ),
    ClusterCertificate: Type.Optional(
      Type.Intersect([
        CertSchema,
        Type.Any({
          description:
            "The cluster certificate issued (signed) by the issuing certificate authority (CA) of the cluster's owner.",
        }),
      ]),
    ),
  },
  {
    ref: 'Certificates',
    description: 'Contains one or more certificates or a certificate signing request (CSR).',
  },
)

export type Certificates = Static<typeof CertificatesSchema>

export const ClusterSchema = Type.Object(
  {
    BackupPolicy: Type.Optional(
      Type.Intersect([
        BackupPolicySchema,
        Type.Any({ description: "The cluster's backup policy." }),
      ]),
    ),
    BackupRetentionPolicy: Type.Optional(
      Type.Intersect([
        BackupRetentionPolicySchema,
        Type.Any({ description: 'A policy that defines how the service retains backups.' }),
      ]),
    ),
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: "The cluster's identifier (ID)." }),
      ]),
    ),
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the cluster was created.' }),
      ]),
    ),
    Hsms: Type.Optional(
      Type.Intersect([
        HsmsSchema,
        Type.Any({ description: 'Contains information about the HSMs in the cluster.' }),
      ]),
    ),
    HsmType: Type.Optional(
      Type.Intersect([
        HsmTypeSchema,
        Type.Any({ description: 'The type of HSM that the cluster contains.' }),
      ]),
    ),
    PreCoPassword: Type.Optional(
      Type.Intersect([
        PreCoPasswordSchema,
        Type.Any({
          description: "The default password for the cluster's Pre-Crypto Officer (PRECO) user.",
        }),
      ]),
    ),
    SecurityGroup: Type.Optional(
      Type.Intersect([
        SecurityGroupSchema,
        Type.Any({ description: "The identifier (ID) of the cluster's security group." }),
      ]),
    ),
    SourceBackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the backup used to create the cluster. This value exists only when the cluster was created from a backup.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([ClusterStateSchema, Type.Any({ description: "The cluster's state." })]),
    ),
    StateMessage: Type.Optional(
      Type.Intersect([
        StateMessageSchema,
        Type.Any({ description: "A description of the cluster's state." }),
      ]),
    ),
    SubnetMapping: Type.Optional(
      Type.Intersect([
        ExternalSubnetMappingSchema,
        Type.Any({
          description:
            'A map from availability zone to the cluster’s subnet in that availability zone.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the virtual private cloud (VPC) that contains the cluster.',
        }),
      ]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificatesSchema,
        Type.Any({
          description: 'Contains one or more certificates or a certificate signing request (CSR).',
        }),
      ]),
    ),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the cluster.' }),
      ]),
    ),
  },
  { ref: 'Cluster', description: 'Contains information about an AWS CloudHSM cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const CreateClusterResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'Information about the cluster that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateClusterResponse' },
)

export type CreateClusterResponse = Static<typeof CreateClusterResponseSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetIds',
  minItems: 1,
  maxItems: 10,
})

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    BackupRetentionPolicy: Type.Optional(
      Type.Intersect([
        BackupRetentionPolicySchema,
        Type.Any({ description: 'A policy that defines how the service retains backups.' }),
      ]),
    ),
    HsmType: Type.Intersect([
      HsmTypeSchema,
      Type.Any({
        description:
          'The type of HSM to use in the cluster. Currently the only allowed value is <code>hsm1.medium</code>.',
      }),
    ]),
    SourceBackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the cluster backup to restore. Use this value to restore the cluster from a backup instead of creating a new cluster. To find the backup ID, use <a>DescribeBackups</a>.',
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          '<p>The identifiers (IDs) of the subnets where you are creating the cluster. You must specify at least one subnet. If you specify multiple subnets, they must meet the following criteria:</p> <ul> <li> <p>All subnets must be in the same virtual private cloud (VPC).</p> </li> <li> <p>You can specify only one subnet per Availability Zone.</p> </li> </ul>',
      }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags to apply to the CloudHSM cluster during creation.' }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const CreateHsmResponseSchema = Type.Object(
  {
    Hsm: Type.Optional(
      Type.Intersect([
        HsmSchema,
        Type.Any({ description: 'Information about the HSM that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateHsmResponse' },
)

export type CreateHsmResponse = Static<typeof CreateHsmResponseSchema>

export const CreateHsmRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          "The identifier (ID) of the HSM's cluster. To find the cluster ID, use <a>DescribeClusters</a>.",
      }),
    ]),
    AvailabilityZone: Type.Intersect([
      ExternalAzSchema,
      Type.Any({
        description:
          "The Availability Zone where you are creating the HSM. To find the cluster's Availability Zones, use <a>DescribeClusters</a>.",
      }),
    ]),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            "The HSM's IP address. If you specify an IP address, use an available address from the subnet that maps to the Availability Zone where you are creating the HSM. If you don't specify an IP address, one is chosen for you from that subnet.",
        }),
      ]),
    ),
  },
  { ref: 'CreateHsmRequest' },
)

export type CreateHsmRequest = Static<typeof CreateHsmRequestSchema>

export const BackupStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('DELETED'),
    Type.Literal('PENDING_DELETION'),
  ],
  { ref: 'BackupState' },
)

export type BackupState = Static<typeof BackupStateSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const BackupSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({ description: 'The identifier (ID) of the backup.' }),
    ]),
    BackupState: Type.Optional(
      Type.Intersect([BackupStateSchema, Type.Any({ description: 'The state of the backup.' })]),
    ),
    ClusterId: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({ description: 'The identifier (ID) of the cluster that was backed up.' }),
      ]),
    ),
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the backup was created.' }),
      ]),
    ),
    CopyTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the backup was copied from a source backup.',
        }),
      ]),
    ),
    NeverExpires: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
        }),
      ]),
    ),
    SourceRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The AWS Region that contains the source backup from which the new backup was copied.',
        }),
      ]),
    ),
    SourceBackup: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the source backup from which the new backup was copied.',
        }),
      ]),
    ),
    SourceCluster: Type.Optional(
      Type.Intersect([
        ClusterIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
        }),
      ]),
    ),
    DeleteTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the backup will be permanently deleted.' }),
      ]),
    ),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags for the backup.' }),
      ]),
    ),
  },
  {
    ref: 'Backup',
    description:
      'Contains information about a backup of an AWS CloudHSM cluster. All backup objects contain the <code>BackupId</code>, <code>BackupState</code>, <code>ClusterId</code>, and <code>CreateTimestamp</code> parameters. Backups that were copied into a destination region additionally contain the <code>CopyTimestamp</code>, <code>SourceBackup</code>, <code>SourceCluster</code>, and <code>SourceRegion</code> parameters. A backup that is pending deletion will include the <code>DeleteTimestamp</code> parameter.',
  },
)

export type Backup = Static<typeof BackupSchema>

export const DeleteBackupResponseSchema = Type.Object(
  {
    Backup: Type.Optional(
      Type.Intersect([
        BackupSchema,
        Type.Any({ description: 'Information on the <code>Backup</code> object deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackupResponse' },
)

export type DeleteBackupResponse = Static<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({
        description:
          'The ID of the backup to be deleted. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      }),
    ]),
  },
  { ref: 'DeleteBackupRequest' },
)

export type DeleteBackupRequest = Static<typeof DeleteBackupRequestSchema>

export const DeleteClusterResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'Information about the cluster that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteClusterResponse' },
)

export type DeleteClusterResponse = Static<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The identifier (ID) of the cluster that you are deleting. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
  },
  { ref: 'DeleteClusterRequest' },
)

export type DeleteClusterRequest = Static<typeof DeleteClusterRequestSchema>

export const DeleteHsmResponseSchema = Type.Object(
  {
    HsmId: Type.Optional(
      Type.Intersect([
        HsmIdSchema,
        Type.Any({ description: 'The identifier (ID) of the HSM that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteHsmResponse' },
)

export type DeleteHsmResponse = Static<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The identifier (ID) of the cluster that contains the HSM that you are deleting.',
      }),
    ]),
    HsmId: Type.Optional(
      Type.Intersect([
        HsmIdSchema,
        Type.Any({ description: 'The identifier (ID) of the HSM that you are deleting.' }),
      ]),
    ),
    EniId: Type.Optional(
      Type.Intersect([
        EniIdSchema,
        Type.Any({
          description:
            'The identifier (ID) of the elastic network interface (ENI) of the HSM that you are deleting.',
        }),
      ]),
    ),
    EniIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the elastic network interface (ENI) of the HSM that you are deleting.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteHsmRequest' },
)

export type DeleteHsmRequest = Static<typeof DeleteHsmRequestSchema>

export const BackupsSchema = Type.Array(BackupSchema, { ref: 'Backups' })

export type Backups = Static<typeof BackupsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '.*', maxLength: 256 })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = Type.Object(
  {
    Backups: Type.Optional(
      Type.Intersect([BackupsSchema, Type.Any({ description: 'A list of backups.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates that the response contains only a subset of backups. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupsResponse' },
)

export type DescribeBackupsResponse = Static<typeof DescribeBackupsResponseSchema>

export const BackupsMaxSizeSchema = Type.Integer({ ref: 'BackupsMaxSize', minimum: 1, maximum: 50 })

export type BackupsMaxSize = Static<typeof BackupsMaxSizeSchema>

export const StringsSchema = Type.Array(StringSchema, { ref: 'Strings' })

export type Strings = Static<typeof StringsSchema>

export const FiltersSchema = Type.Record(Type.String(), StringsSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const DescribeBackupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>NextToken</code> value that you received in the previous response. Use this value to get more backups.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BackupsMaxSizeSchema,
        Type.Any({
          description:
            'The maximum number of backups to return in the response. When there are more backups than the number you specify, the response contains a <code>NextToken</code> value.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
        }),
      ]),
    ),
    SortAscending: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Designates whether or not to sort the return backups by ascending chronological order of generation.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupsRequest' },
)

export type DescribeBackupsRequest = Static<typeof DescribeBackupsRequestSchema>

export const ClustersSchema = Type.Array(ClusterSchema, { ref: 'Clusters' })

export type Clusters = Static<typeof ClustersSchema>

export const DescribeClustersResponseSchema = Type.Object(
  {
    Clusters: Type.Optional(
      Type.Intersect([ClustersSchema, Type.Any({ description: 'A list of clusters.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates that the response contains only a subset of clusters. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersResponse' },
)

export type DescribeClustersResponse = Static<typeof DescribeClustersResponseSchema>

export const ClustersMaxSizeSchema = Type.Integer({
  ref: 'ClustersMaxSize',
  minimum: 1,
  maximum: 25,
})

export type ClustersMaxSize = Static<typeof ClustersMaxSizeSchema>

export const DescribeClustersRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>NextToken</code> value that you received in the previous response. Use this value to get more clusters.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ClustersMaxSizeSchema,
        Type.Any({
          description:
            'The maximum number of clusters to return in the response. When there are more clusters than the number you specify, the response contains a <code>NextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersRequest' },
)

export type DescribeClustersRequest = Static<typeof DescribeClustersRequestSchema>

export const InitializeClusterResponseSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([ClusterStateSchema, Type.Any({ description: "The cluster's state." })]),
    ),
    StateMessage: Type.Optional(
      Type.Intersect([
        StateMessageSchema,
        Type.Any({ description: "A description of the cluster's state." }),
      ]),
    ),
  },
  { ref: 'InitializeClusterResponse' },
)

export type InitializeClusterResponse = Static<typeof InitializeClusterResponseSchema>

export const InitializeClusterRequestSchema = Type.Object(
  {
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The identifier (ID) of the cluster that you are claiming. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
    SignedCert: Type.Intersect([
      CertSchema,
      Type.Any({
        description:
          'The cluster certificate issued (signed) by your issuing certificate authority (CA). The certificate must be in PEM format and can contain a maximum of 5000 characters.',
      }),
    ]),
    TrustAnchor: Type.Intersect([
      CertSchema,
      Type.Any({
        description:
          'The issuing certificate of the issuing certificate authority (CA) that issued (signed) the cluster certificate. You must use a self-signed certificate. The certificate used to sign the HSM CSR must be directly available, and thus must be the root certificate. The certificate must be in PEM format and can contain a maximum of 5000 characters.',
      }),
    ]),
  },
  { ref: 'InitializeClusterRequest' },
)

export type InitializeClusterRequest = Static<typeof InitializeClusterRequestSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    TagList: Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tags.' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates that the response contains only a subset of tags. Use this value in a subsequent <code>ListTags</code> request to get more tags.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsResponse' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '(?:cluster|backup)-[2-7a-zA-Z]{11,16}',
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const MaxSizeSchema = Type.Integer({ ref: 'MaxSize', minimum: 1, maximum: 100 })

export type MaxSize = Static<typeof MaxSizeSchema>

export const ListTagsRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>NextToken</code> value that you received in the previous response. Use this value to get more tags.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSizeSchema,
        Type.Any({
          description:
            'The maximum number of tags to return in the response. When there are more tags than the number you specify, the response contains a <code>NextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsRequest' },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const ModifyBackupAttributesResponseSchema = Type.Object(
  { Backup: Type.Optional(BackupSchema) },
  { ref: 'ModifyBackupAttributesResponse' },
)

export type ModifyBackupAttributesResponse = Static<typeof ModifyBackupAttributesResponseSchema>

export const ModifyBackupAttributesRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({
        description:
          'The identifier (ID) of the backup to modify. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      }),
    ]),
    NeverExpires: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
      }),
    ]),
  },
  { ref: 'ModifyBackupAttributesRequest' },
)

export type ModifyBackupAttributesRequest = Static<typeof ModifyBackupAttributesRequestSchema>

export const ModifyClusterResponseSchema = Type.Object(
  { Cluster: Type.Optional(ClusterSchema) },
  { ref: 'ModifyClusterResponse' },
)

export type ModifyClusterResponse = Static<typeof ModifyClusterResponseSchema>

export const ModifyClusterRequestSchema = Type.Object(
  {
    BackupRetentionPolicy: Type.Intersect([
      BackupRetentionPolicySchema,
      Type.Any({ description: 'A policy that defines how the service retains backups.' }),
    ]),
    ClusterId: Type.Intersect([
      ClusterIdSchema,
      Type.Any({
        description:
          'The identifier (ID) of the cluster that you want to modify. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
  },
  { ref: 'ModifyClusterRequest' },
)

export type ModifyClusterRequest = Static<typeof ModifyClusterRequestSchema>

export const RestoreBackupResponseSchema = Type.Object(
  {
    Backup: Type.Optional(
      Type.Intersect([
        BackupSchema,
        Type.Any({ description: 'Information on the <code>Backup</code> object created.' }),
      ]),
    ),
  },
  { ref: 'RestoreBackupResponse' },
)

export type RestoreBackupResponse = Static<typeof RestoreBackupResponseSchema>

export const RestoreBackupRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({
        description:
          'The ID of the backup to be restored. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      }),
    ]),
  },
  { ref: 'RestoreBackupRequest' },
)

export type RestoreBackupRequest = Static<typeof RestoreBackupRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The cluster identifier (ID) for the cluster that you are tagging. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
    TagList: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A list of one or more tags.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The cluster identifier (ID) for the cluster whose tags you are removing. To find the cluster ID, use <a>DescribeClusters</a>.',
      }),
    ]),
    TagKeyList: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of one or more tag keys for the tags that you are removing. Specify only the tag keys, not the tag values.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const FieldSchema = Type.String({ ref: 'Field', pattern: '[a-zA-Z0-9_-]+' })

export type Field = Static<typeof FieldSchema>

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
