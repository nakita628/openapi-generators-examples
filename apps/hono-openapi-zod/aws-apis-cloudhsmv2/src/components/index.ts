import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const RegionSchema = z
  .string()
  .regex(/[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d/)
  .meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const BackupIdSchema = z
  .string()
  .regex(/backup-[2-7a-zA-Z]{11,16}/)
  .meta({ ref: 'BackupId' })

export type BackupId = z.infer<typeof BackupIdSchema>

export const ClusterIdSchema = z
  .string()
  .regex(/cluster-[2-7a-zA-Z]{11,16}/)
  .meta({ ref: 'ClusterId' })

export type ClusterId = z.infer<typeof ClusterIdSchema>

export const DestinationBackupSchema = z
  .object({
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when both the source backup was created.' }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The AWS region that contains the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
    SourceBackup: z
      .intersection(
        BackupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
    SourceCluster: z
      .intersection(
        ClusterIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the backup that will be copied and created by the <a>CopyBackupToRegion</a> operation.',
  })
  .meta({ ref: 'DestinationBackup' })

export type DestinationBackup = z.infer<typeof DestinationBackupSchema>

export const CopyBackupToRegionResponseSchema = z
  .object({
    DestinationBackup: z
      .intersection(
        DestinationBackupSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information on the backup that will be copied to the destination region, including CreateTimestamp, SourceBackup, SourceCluster, and Source Region. CreateTimestamp of the destination backup will be the same as that of the source backup.</p> <p>You will need to use the <code>sourceBackupID</code> returned in this operation to use the <a>DescribeBackups</a> operation on the backup that will be copied to the destination region.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyBackupToRegionResponse' })

export type CopyBackupToRegionResponse = z.infer<typeof CopyBackupToRegionResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({ description: 'Contains a tag. A tag is a key-value pair.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CopyBackupToRegionRequestSchema = z
  .object({
    DestinationRegion: z.intersection(
      RegionSchema,
      z
        .any()
        .meta({
          description: 'The AWS region that will contain your copied CloudHSM cluster backup.',
        }),
    ),
    BackupId: z.intersection(
      BackupIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the backup that will be copied to the destination region. ',
        }),
    ),
    TagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Tags to apply to the destination backup during creation. If you specify tags, only these tags will be applied to the destination backup. If you do not specify tags, the service copies tags from the source backup to the destination backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyBackupToRegionRequest' })

export type CopyBackupToRegionRequest = z.infer<typeof CopyBackupToRegionRequestSchema>

export const CloudHsmAccessDeniedExceptionSchema = z
  .any()
  .meta({ ref: 'CloudHsmAccessDeniedException' })

export type CloudHsmAccessDeniedException = z.infer<typeof CloudHsmAccessDeniedExceptionSchema>

export const CloudHsmInternalFailureExceptionSchema = z
  .any()
  .meta({ ref: 'CloudHsmInternalFailureException' })

export type CloudHsmInternalFailureException = z.infer<
  typeof CloudHsmInternalFailureExceptionSchema
>

export const CloudHsmInvalidRequestExceptionSchema = z
  .any()
  .meta({ ref: 'CloudHsmInvalidRequestException' })

export type CloudHsmInvalidRequestException = z.infer<typeof CloudHsmInvalidRequestExceptionSchema>

export const CloudHsmResourceNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'CloudHsmResourceNotFoundException' })

export type CloudHsmResourceNotFoundException = z.infer<
  typeof CloudHsmResourceNotFoundExceptionSchema
>

export const CloudHsmServiceExceptionSchema = z.any().meta({ ref: 'CloudHsmServiceException' })

export type CloudHsmServiceException = z.infer<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmTagExceptionSchema = z.any().meta({ ref: 'CloudHsmTagException' })

export type CloudHsmTagException = z.infer<typeof CloudHsmTagExceptionSchema>

export const BackupPolicySchema = z.literal('DEFAULT').meta({ ref: 'BackupPolicy' })

export type BackupPolicy = z.infer<typeof BackupPolicySchema>

export const BackupRetentionTypeSchema = z.literal('DAYS').meta({ ref: 'BackupRetentionType' })

export type BackupRetentionType = z.infer<typeof BackupRetentionTypeSchema>

export const BackupRetentionValueSchema = z
  .string()
  .regex(/[0-9]+/)
  .min(1)
  .max(3)
  .meta({ ref: 'BackupRetentionValue' })

export type BackupRetentionValue = z.infer<typeof BackupRetentionValueSchema>

export const BackupRetentionPolicySchema = z
  .object({
    Type: z
      .intersection(
        BackupRetentionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of backup retention policy. For the <code>DAYS</code> type, the value is the number of days to retain backups.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        BackupRetentionValueSchema,
        z.any().meta({ description: 'Use a value between 7 - 379.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A policy that defines the number of days to retain backups.' })
  .meta({ ref: 'BackupRetentionPolicy' })

export type BackupRetentionPolicy = z.infer<typeof BackupRetentionPolicySchema>

export const ExternalAzSchema = z
  .string()
  .regex(/[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d[a-z]/)
  .meta({ ref: 'ExternalAz' })

export type ExternalAz = z.infer<typeof ExternalAzSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/subnet-[0-9a-fA-F]{8,17}/)
  .meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const EniIdSchema = z
  .string()
  .regex(/eni-[0-9a-fA-F]{8,17}/)
  .meta({ ref: 'EniId' })

export type EniId = z.infer<typeof EniIdSchema>

export const IpAddressSchema = z
  .string()
  .regex(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)
  .meta({ ref: 'IpAddress' })

export type IpAddress = z.infer<typeof IpAddressSchema>

export const HsmIdSchema = z
  .string()
  .regex(/hsm-[2-7a-zA-Z]{11,16}/)
  .meta({ ref: 'HsmId' })

export type HsmId = z.infer<typeof HsmIdSchema>

export const HsmStateSchema = z
  .enum(['CREATE_IN_PROGRESS', 'ACTIVE', 'DEGRADED', 'DELETE_IN_PROGRESS', 'DELETED'])
  .meta({ ref: 'HsmState' })

export type HsmState = z.infer<typeof HsmStateSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const HsmSchema = z
  .object({
    AvailabilityZone: z
      .intersection(
        ExternalAzSchema,
        z.any().meta({ description: 'The Availability Zone that contains the HSM.' }),
      )
      .exactOptional(),
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The identifier (ID) of the cluster that contains the HSM.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description: "The subnet that contains the HSM's elastic network interface (ENI).",
          }),
      )
      .exactOptional(),
    EniId: z
      .intersection(
        EniIdSchema,
        z
          .any()
          .meta({
            description: "The identifier (ID) of the HSM's elastic network interface (ENI).",
          }),
      )
      .exactOptional(),
    EniIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({ description: "The IP address of the HSM's elastic network interface (ENI)." }),
      )
      .exactOptional(),
    HsmId: z.intersection(HsmIdSchema, z.any().meta({ description: "The HSM's identifier (ID)." })),
    State: z
      .intersection(HsmStateSchema, z.any().meta({ description: "The HSM's state." }))
      .exactOptional(),
    StateMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "A description of the HSM's state." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a hardware security module (HSM) in an AWS CloudHSM cluster.',
  })
  .meta({ ref: 'Hsm' })

export type Hsm = z.infer<typeof HsmSchema>

export const HsmsSchema = z.array(HsmSchema).meta({ ref: 'Hsms' })

export type Hsms = z.infer<typeof HsmsSchema>

export const HsmTypeSchema = z
  .string()
  .regex(/(hsm1\.medium)/)
  .meta({ ref: 'HsmType' })

export type HsmType = z.infer<typeof HsmTypeSchema>

export const PreCoPasswordSchema = z.string().min(7).max(32).meta({ ref: 'PreCoPassword' })

export type PreCoPassword = z.infer<typeof PreCoPasswordSchema>

export const SecurityGroupSchema = z
  .string()
  .regex(/sg-[0-9a-fA-F]{8,17}/)
  .meta({ ref: 'SecurityGroup' })

export type SecurityGroup = z.infer<typeof SecurityGroupSchema>

export const ClusterStateSchema = z
  .enum([
    'CREATE_IN_PROGRESS',
    'UNINITIALIZED',
    'INITIALIZE_IN_PROGRESS',
    'INITIALIZED',
    'ACTIVE',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DEGRADED',
  ])
  .meta({ ref: 'ClusterState' })

export type ClusterState = z.infer<typeof ClusterStateSchema>

export const StateMessageSchema = z.string().regex(/.*/).max(300).meta({ ref: 'StateMessage' })

export type StateMessage = z.infer<typeof StateMessageSchema>

export const ExternalSubnetMappingSchema = z
  .record(z.string(), SubnetIdSchema)
  .meta({ ref: 'ExternalSubnetMapping' })

export type ExternalSubnetMapping = z.infer<typeof ExternalSubnetMappingSchema>

export const VpcIdSchema = z
  .string()
  .regex(/vpc-[0-9a-fA-F]/)
  .meta({ ref: 'VpcId' })

export type VpcId = z.infer<typeof VpcIdSchema>

export const CertSchema = z
  .string()
  .regex(/[a-zA-Z0-9+-\/=\s]*/)
  .max(5000)
  .meta({ ref: 'Cert' })

export type Cert = z.infer<typeof CertSchema>

export const CertificatesSchema = z
  .object({
    ClusterCsr: z
      .intersection(
        CertSchema,
        z
          .any()
          .meta({
            description:
              "The cluster's certificate signing request (CSR). The CSR exists only when the cluster's state is <code>UNINITIALIZED</code>.",
          }),
      )
      .exactOptional(),
    HsmCertificate: z
      .intersection(
        CertSchema,
        z.any().meta({ description: 'The HSM certificate issued (signed) by the HSM hardware.' }),
      )
      .exactOptional(),
    AwsHardwareCertificate: z
      .intersection(
        CertSchema,
        z
          .any()
          .meta({ description: 'The HSM hardware certificate issued (signed) by AWS CloudHSM.' }),
      )
      .exactOptional(),
    ManufacturerHardwareCertificate: z
      .intersection(
        CertSchema,
        z
          .any()
          .meta({
            description:
              'The HSM hardware certificate issued (signed) by the hardware manufacturer.',
          }),
      )
      .exactOptional(),
    ClusterCertificate: z
      .intersection(
        CertSchema,
        z
          .any()
          .meta({
            description:
              "The cluster certificate issued (signed) by the issuing certificate authority (CA) of the cluster's owner.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains one or more certificates or a certificate signing request (CSR).',
  })
  .meta({ ref: 'Certificates' })

export type Certificates = z.infer<typeof CertificatesSchema>

export const ClusterSchema = z
  .object({
    BackupPolicy: z
      .intersection(
        BackupPolicySchema,
        z.any().meta({ description: "The cluster's backup policy." }),
      )
      .exactOptional(),
    BackupRetentionPolicy: z
      .intersection(
        BackupRetentionPolicySchema,
        z.any().meta({ description: 'A policy that defines how the service retains backups.' }),
      )
      .exactOptional(),
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: "The cluster's identifier (ID)." }),
      )
      .exactOptional(),
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the cluster was created.' }),
      )
      .exactOptional(),
    Hsms: z
      .intersection(
        HsmsSchema,
        z.any().meta({ description: 'Contains information about the HSMs in the cluster.' }),
      )
      .exactOptional(),
    HsmType: z
      .intersection(
        HsmTypeSchema,
        z.any().meta({ description: 'The type of HSM that the cluster contains.' }),
      )
      .exactOptional(),
    PreCoPassword: z
      .intersection(
        PreCoPasswordSchema,
        z
          .any()
          .meta({
            description: "The default password for the cluster's Pre-Crypto Officer (PRECO) user.",
          }),
      )
      .exactOptional(),
    SecurityGroup: z
      .intersection(
        SecurityGroupSchema,
        z.any().meta({ description: "The identifier (ID) of the cluster's security group." }),
      )
      .exactOptional(),
    SourceBackupId: z
      .intersection(
        BackupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the backup used to create the cluster. This value exists only when the cluster was created from a backup.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(ClusterStateSchema, z.any().meta({ description: "The cluster's state." }))
      .exactOptional(),
    StateMessage: z
      .intersection(
        StateMessageSchema,
        z.any().meta({ description: "A description of the cluster's state." }),
      )
      .exactOptional(),
    SubnetMapping: z
      .intersection(
        ExternalSubnetMappingSchema,
        z
          .any()
          .meta({
            description:
              'A map from availability zone to the cluster’s subnet in that availability zone.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the virtual private cloud (VPC) that contains the cluster.',
          }),
      )
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificatesSchema,
        z
          .any()
          .meta({
            description:
              'Contains one or more certificates or a certificate signing request (CSR).',
          }),
      )
      .exactOptional(),
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an AWS CloudHSM cluster.' })
  .meta({ ref: 'Cluster' })

export type Cluster = z.infer<typeof ClusterSchema>

export const CreateClusterResponseSchema = z
  .object({
    Cluster: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: 'Information about the cluster that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterResponse' })

export type CreateClusterResponse = z.infer<typeof CreateClusterResponseSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).min(1).max(10).meta({ ref: 'SubnetIds' })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const CreateClusterRequestSchema = z
  .object({
    BackupRetentionPolicy: z
      .intersection(
        BackupRetentionPolicySchema,
        z.any().meta({ description: 'A policy that defines how the service retains backups.' }),
      )
      .exactOptional(),
    HsmType: z.intersection(
      HsmTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of HSM to use in the cluster. Currently the only allowed value is <code>hsm1.medium</code>.',
        }),
    ),
    SourceBackupId: z
      .intersection(
        BackupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the cluster backup to restore. Use this value to restore the cluster from a backup instead of creating a new cluster. To find the backup ID, use <a>DescribeBackups</a>.',
          }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifiers (IDs) of the subnets where you are creating the cluster. You must specify at least one subnet. If you specify multiple subnets, they must meet the following criteria:</p> <ul> <li> <p>All subnets must be in the same virtual private cloud (VPC).</p> </li> <li> <p>You can specify only one subnet per Availability Zone.</p> </li> </ul>',
        }),
    ),
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to apply to the CloudHSM cluster during creation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateClusterRequest' })

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const CreateHsmResponseSchema = z
  .object({
    Hsm: z
      .intersection(
        HsmSchema,
        z.any().meta({ description: 'Information about the HSM that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHsmResponse' })

export type CreateHsmResponse = z.infer<typeof CreateHsmResponseSchema>

export const CreateHsmRequestSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier (ID) of the HSM's cluster. To find the cluster ID, use <a>DescribeClusters</a>.",
        }),
    ),
    AvailabilityZone: z.intersection(
      ExternalAzSchema,
      z
        .any()
        .meta({
          description:
            "The Availability Zone where you are creating the HSM. To find the cluster's Availability Zones, use <a>DescribeClusters</a>.",
        }),
    ),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              "The HSM's IP address. If you specify an IP address, use an available address from the subnet that maps to the Availability Zone where you are creating the HSM. If you don't specify an IP address, one is chosen for you from that subnet.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHsmRequest' })

export type CreateHsmRequest = z.infer<typeof CreateHsmRequestSchema>

export const BackupStateSchema = z
  .enum(['CREATE_IN_PROGRESS', 'READY', 'DELETED', 'PENDING_DELETION'])
  .meta({ ref: 'BackupState' })

export type BackupState = z.infer<typeof BackupStateSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const BackupSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z.any().meta({ description: 'The identifier (ID) of the backup.' }),
    ),
    BackupState: z
      .intersection(BackupStateSchema, z.any().meta({ description: 'The state of the backup.' }))
      .exactOptional(),
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The identifier (ID) of the cluster that was backed up.' }),
      )
      .exactOptional(),
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the backup was created.' }),
      )
      .exactOptional(),
    CopyTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the backup was copied from a source backup.',
          }),
      )
      .exactOptional(),
    NeverExpires: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
          }),
      )
      .exactOptional(),
    SourceRegion: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region that contains the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
    SourceBackup: z
      .intersection(
        BackupIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
    SourceCluster: z
      .intersection(
        ClusterIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
          }),
      )
      .exactOptional(),
    DeleteTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time when the backup will be permanently deleted.' }),
      )
      .exactOptional(),
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The list of tags for the backup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a backup of an AWS CloudHSM cluster. All backup objects contain the <code>BackupId</code>, <code>BackupState</code>, <code>ClusterId</code>, and <code>CreateTimestamp</code> parameters. Backups that were copied into a destination region additionally contain the <code>CopyTimestamp</code>, <code>SourceBackup</code>, <code>SourceCluster</code>, and <code>SourceRegion</code> parameters. A backup that is pending deletion will include the <code>DeleteTimestamp</code> parameter.',
  })
  .meta({ ref: 'Backup' })

export type Backup = z.infer<typeof BackupSchema>

export const DeleteBackupResponseSchema = z
  .object({
    Backup: z
      .intersection(
        BackupSchema,
        z.any().meta({ description: 'Information on the <code>Backup</code> object deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBackupResponse' })

export type DeleteBackupResponse = z.infer<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the backup to be deleted. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
        }),
    ),
  })
  .meta({ ref: 'DeleteBackupRequest' })

export type DeleteBackupRequest = z.infer<typeof DeleteBackupRequestSchema>

export const DeleteClusterResponseSchema = z
  .object({
    Cluster: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: 'Information about the cluster that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteClusterResponse' })

export type DeleteClusterResponse = z.infer<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier (ID) of the cluster that you are deleting. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
  })
  .meta({ ref: 'DeleteClusterRequest' })

export type DeleteClusterRequest = z.infer<typeof DeleteClusterRequestSchema>

export const DeleteHsmResponseSchema = z
  .object({
    HsmId: z
      .intersection(
        HsmIdSchema,
        z.any().meta({ description: 'The identifier (ID) of the HSM that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteHsmResponse' })

export type DeleteHsmResponse = z.infer<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier (ID) of the cluster that contains the HSM that you are deleting.',
        }),
    ),
    HsmId: z
      .intersection(
        HsmIdSchema,
        z.any().meta({ description: 'The identifier (ID) of the HSM that you are deleting.' }),
      )
      .exactOptional(),
    EniId: z
      .intersection(
        EniIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier (ID) of the elastic network interface (ENI) of the HSM that you are deleting.',
          }),
      )
      .exactOptional(),
    EniIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the elastic network interface (ENI) of the HSM that you are deleting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteHsmRequest' })

export type DeleteHsmRequest = z.infer<typeof DeleteHsmRequestSchema>

export const BackupsSchema = z.array(BackupSchema).meta({ ref: 'Backups' })

export type Backups = z.infer<typeof BackupsSchema>

export const NextTokenSchema = z.string().regex(/.*/).max(256).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = z
  .object({
    Backups: z
      .intersection(BackupsSchema, z.any().meta({ description: 'A list of backups.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates that the response contains only a subset of backups. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeBackupsResponse' })

export type DescribeBackupsResponse = z.infer<typeof DescribeBackupsResponseSchema>

export const BackupsMaxSizeSchema = z.int().min(1).max(50).meta({ ref: 'BackupsMaxSize' })

export type BackupsMaxSize = z.infer<typeof BackupsMaxSizeSchema>

export const StringsSchema = z.array(StringSchema).meta({ ref: 'Strings' })

export type Strings = z.infer<typeof StringsSchema>

export const FiltersSchema = z.record(z.string(), StringsSchema).meta({ ref: 'Filters' })

export type Filters = z.infer<typeof FiltersSchema>

export const DescribeBackupsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>NextToken</code> value that you received in the previous response. Use this value to get more backups.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        BackupsMaxSizeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of backups to return in the response. When there are more backups than the number you specify, the response contains a <code>NextToken</code> value.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
          }),
      )
      .exactOptional(),
    SortAscending: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Designates whether or not to sort the return backups by ascending chronological order of generation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeBackupsRequest' })

export type DescribeBackupsRequest = z.infer<typeof DescribeBackupsRequestSchema>

export const ClustersSchema = z.array(ClusterSchema).meta({ ref: 'Clusters' })

export type Clusters = z.infer<typeof ClustersSchema>

export const DescribeClustersResponseSchema = z
  .object({
    Clusters: z
      .intersection(ClustersSchema, z.any().meta({ description: 'A list of clusters.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates that the response contains only a subset of clusters. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClustersResponse' })

export type DescribeClustersResponse = z.infer<typeof DescribeClustersResponseSchema>

export const ClustersMaxSizeSchema = z.int().min(1).max(25).meta({ ref: 'ClustersMaxSize' })

export type ClustersMaxSize = z.infer<typeof ClustersMaxSizeSchema>

export const DescribeClustersRequestSchema = z
  .object({
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>NextToken</code> value that you received in the previous response. Use this value to get more clusters.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        ClustersMaxSizeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of clusters to return in the response. When there are more clusters than the number you specify, the response contains a <code>NextToken</code> value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeClustersRequest' })

export type DescribeClustersRequest = z.infer<typeof DescribeClustersRequestSchema>

export const InitializeClusterResponseSchema = z
  .object({
    State: z
      .intersection(ClusterStateSchema, z.any().meta({ description: "The cluster's state." }))
      .exactOptional(),
    StateMessage: z
      .intersection(
        StateMessageSchema,
        z.any().meta({ description: "A description of the cluster's state." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InitializeClusterResponse' })

export type InitializeClusterResponse = z.infer<typeof InitializeClusterResponseSchema>

export const InitializeClusterRequestSchema = z
  .object({
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier (ID) of the cluster that you are claiming. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
    SignedCert: z.intersection(
      CertSchema,
      z
        .any()
        .meta({
          description:
            'The cluster certificate issued (signed) by your issuing certificate authority (CA). The certificate must be in PEM format and can contain a maximum of 5000 characters.',
        }),
    ),
    TrustAnchor: z.intersection(
      CertSchema,
      z
        .any()
        .meta({
          description:
            'The issuing certificate of the issuing certificate authority (CA) that issued (signed) the cluster certificate. You must use a self-signed certificate. The certificate used to sign the HSM CSR must be directly available, and thus must be the root certificate. The certificate must be in PEM format and can contain a maximum of 5000 characters.',
        }),
    ),
  })
  .meta({ ref: 'InitializeClusterRequest' })

export type InitializeClusterRequest = z.infer<typeof InitializeClusterRequestSchema>

export const ListTagsResponseSchema = z
  .object({
    TagList: z.intersection(TagListSchema, z.any().meta({ description: 'A list of tags.' })),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates that the response contains only a subset of tags. Use this value in a subsequent <code>ListTags</code> request to get more tags.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsResponse' })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/(?:cluster|backup)-[2-7a-zA-Z]{11,16}/)
  .meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const MaxSizeSchema = z.int().min(1).max(100).meta({ ref: 'MaxSize' })

export type MaxSize = z.infer<typeof MaxSizeSchema>

export const ListTagsRequestSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>NextToken</code> value that you received in the previous response. Use this value to get more tags.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSizeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of tags to return in the response. When there are more tags than the number you specify, the response contains a <code>NextToken</code> value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsRequest' })

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const ModifyBackupAttributesResponseSchema = z
  .object({ Backup: BackupSchema.exactOptional() })
  .meta({ ref: 'ModifyBackupAttributesResponse' })

export type ModifyBackupAttributesResponse = z.infer<typeof ModifyBackupAttributesResponseSchema>

export const ModifyBackupAttributesRequestSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier (ID) of the backup to modify. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
        }),
    ),
    NeverExpires: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
        }),
    ),
  })
  .meta({ ref: 'ModifyBackupAttributesRequest' })

export type ModifyBackupAttributesRequest = z.infer<typeof ModifyBackupAttributesRequestSchema>

export const ModifyClusterResponseSchema = z
  .object({ Cluster: ClusterSchema.exactOptional() })
  .meta({ ref: 'ModifyClusterResponse' })

export type ModifyClusterResponse = z.infer<typeof ModifyClusterResponseSchema>

export const ModifyClusterRequestSchema = z
  .object({
    BackupRetentionPolicy: z.intersection(
      BackupRetentionPolicySchema,
      z.any().meta({ description: 'A policy that defines how the service retains backups.' }),
    ),
    ClusterId: z.intersection(
      ClusterIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier (ID) of the cluster that you want to modify. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
  })
  .meta({ ref: 'ModifyClusterRequest' })

export type ModifyClusterRequest = z.infer<typeof ModifyClusterRequestSchema>

export const RestoreBackupResponseSchema = z
  .object({
    Backup: z
      .intersection(
        BackupSchema,
        z.any().meta({ description: 'Information on the <code>Backup</code> object created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RestoreBackupResponse' })

export type RestoreBackupResponse = z.infer<typeof RestoreBackupResponseSchema>

export const RestoreBackupRequestSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the backup to be restored. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
        }),
    ),
  })
  .meta({ ref: 'RestoreBackupRequest' })

export type RestoreBackupRequest = z.infer<typeof RestoreBackupRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The cluster identifier (ID) for the cluster that you are tagging. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
    TagList: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of one or more tags.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The cluster identifier (ID) for the cluster whose tags you are removing. To find the cluster ID, use <a>DescribeClusters</a>.',
        }),
    ),
    TagKeyList: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more tag keys for the tags that you are removing. Specify only the tag keys, not the tag values.',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const FieldSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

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
