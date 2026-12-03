import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d/),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const BackupIdSchema = v.pipe(v.string(), v.regex(/backup-[2-7a-zA-Z]{11,16}/))

export type BackupId = v.InferOutput<typeof BackupIdSchema>

export const ClusterIdSchema = v.pipe(v.string(), v.regex(/cluster-[2-7a-zA-Z]{11,16}/))

export type ClusterId = v.InferOutput<typeof ClusterIdSchema>

export const DestinationBackupSchema = v.pipe(
  v.partial(
    v.object({
      CreateTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when both the source backup was created.'),
        ),
      ]),
      SourceRegion: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS region that contains the source backup from which the new backup was copied.',
          ),
        ),
      ]),
      SourceBackup: v.intersect([
        BackupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the source backup from which the new backup was copied.',
          ),
        ),
      ]),
      SourceCluster: v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the backup that will be copied and created by the <a>CopyBackupToRegion</a> operation.',
  ),
)

export type DestinationBackup = v.InferOutput<typeof DestinationBackupSchema>

export const CopyBackupToRegionResponseSchema = v.partial(
  v.object({
    DestinationBackup: v.intersect([
      DestinationBackupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information on the backup that will be copied to the destination region, including CreateTimestamp, SourceBackup, SourceCluster, and Source Region. CreateTimestamp of the destination backup will be the same as that of the source backup.</p> <p>You will need to use the <code>sourceBackupID</code> returned in this operation to use the <a>DescribeBackups</a> operation on the backup that will be copied to the destination region.</p>',
        ),
      ),
    ]),
  }),
)

export type CopyBackupToRegionResponse = v.InferOutput<typeof CopyBackupToRegionResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description('Contains a tag. A tag is a key-value pair.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CopyBackupToRegionRequestSchema = v.object({
  DestinationRegion: v.intersect([
    RegionSchema,
    v.pipe(
      v.any(),
      v.description('The AWS region that will contain your copied CloudHSM cluster backup.'),
    ),
  ]),
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the backup that will be copied to the destination region. '),
    ),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to apply to the destination backup during creation. If you specify tags, only these tags will be applied to the destination backup. If you do not specify tags, the service copies tags from the source backup to the destination backup.',
        ),
      ),
    ]),
  ),
})

export type CopyBackupToRegionRequest = v.InferOutput<typeof CopyBackupToRegionRequestSchema>

export const CloudHsmAccessDeniedExceptionSchema = v.any()

export type CloudHsmAccessDeniedException = v.InferOutput<
  typeof CloudHsmAccessDeniedExceptionSchema
>

export const CloudHsmInternalFailureExceptionSchema = v.any()

export type CloudHsmInternalFailureException = v.InferOutput<
  typeof CloudHsmInternalFailureExceptionSchema
>

export const CloudHsmInvalidRequestExceptionSchema = v.any()

export type CloudHsmInvalidRequestException = v.InferOutput<
  typeof CloudHsmInvalidRequestExceptionSchema
>

export const CloudHsmResourceNotFoundExceptionSchema = v.any()

export type CloudHsmResourceNotFoundException = v.InferOutput<
  typeof CloudHsmResourceNotFoundExceptionSchema
>

export const CloudHsmServiceExceptionSchema = v.any()

export type CloudHsmServiceException = v.InferOutput<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmTagExceptionSchema = v.any()

export type CloudHsmTagException = v.InferOutput<typeof CloudHsmTagExceptionSchema>

export const BackupPolicySchema = v.literal('DEFAULT')

export type BackupPolicy = v.InferOutput<typeof BackupPolicySchema>

export const BackupRetentionTypeSchema = v.literal('DAYS')

export type BackupRetentionType = v.InferOutput<typeof BackupRetentionTypeSchema>

export const BackupRetentionValueSchema = v.pipe(
  v.string(),
  v.regex(/[0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(3),
)

export type BackupRetentionValue = v.InferOutput<typeof BackupRetentionValueSchema>

export const BackupRetentionPolicySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        BackupRetentionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of backup retention policy. For the <code>DAYS</code> type, the value is the number of days to retain backups.',
          ),
        ),
      ]),
      Value: v.intersect([
        BackupRetentionValueSchema,
        v.pipe(v.any(), v.description('Use a value between 7 - 379.')),
      ]),
    }),
  ),
  v.description('A policy that defines the number of days to retain backups.'),
)

export type BackupRetentionPolicy = v.InferOutput<typeof BackupRetentionPolicySchema>

export const ExternalAzSchema = v.pipe(
  v.string(),
  v.regex(/[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d[a-z]/),
)

export type ExternalAz = v.InferOutput<typeof ExternalAzSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.regex(/subnet-[0-9a-fA-F]{8,17}/))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const EniIdSchema = v.pipe(v.string(), v.regex(/eni-[0-9a-fA-F]{8,17}/))

export type EniId = v.InferOutput<typeof EniIdSchema>

export const IpAddressSchema = v.pipe(v.string(), v.regex(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const HsmIdSchema = v.pipe(v.string(), v.regex(/hsm-[2-7a-zA-Z]{11,16}/))

export type HsmId = v.InferOutput<typeof HsmIdSchema>

export const HsmStateSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'ACTIVE',
  'DEGRADED',
  'DELETE_IN_PROGRESS',
  'DELETED',
])

export type HsmState = v.InferOutput<typeof HsmStateSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const HsmSchema = v.pipe(
  v.object({
    AvailabilityZone: v.optional(
      v.intersect([
        ExternalAzSchema,
        v.pipe(v.any(), v.description('The Availability Zone that contains the HSM.')),
      ]),
    ),
    ClusterId: v.optional(
      v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The identifier (ID) of the cluster that contains the HSM.')),
      ]),
    ),
    SubnetId: v.optional(
      v.intersect([
        SubnetIdSchema,
        v.pipe(
          v.any(),
          v.description("The subnet that contains the HSM's elastic network interface (ENI)."),
        ),
      ]),
    ),
    EniId: v.optional(
      v.intersect([
        EniIdSchema,
        v.pipe(
          v.any(),
          v.description("The identifier (ID) of the HSM's elastic network interface (ENI)."),
        ),
      ]),
    ),
    EniIp: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description("The IP address of the HSM's elastic network interface (ENI)."),
        ),
      ]),
    ),
    HsmId: v.intersect([HsmIdSchema, v.pipe(v.any(), v.description("The HSM's identifier (ID)."))]),
    State: v.optional(
      v.intersect([HsmStateSchema, v.pipe(v.any(), v.description("The HSM's state."))]),
    ),
    StateMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("A description of the HSM's state.")),
      ]),
    ),
  }),
  v.description(
    'Contains information about a hardware security module (HSM) in an AWS CloudHSM cluster.',
  ),
)

export type Hsm = v.InferOutput<typeof HsmSchema>

export const HsmsSchema = v.array(HsmSchema)

export type Hsms = v.InferOutput<typeof HsmsSchema>

export const HsmTypeSchema = v.pipe(v.string(), v.regex(/(hsm1\.medium)/))

export type HsmType = v.InferOutput<typeof HsmTypeSchema>

export const PreCoPasswordSchema = v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(32))

export type PreCoPassword = v.InferOutput<typeof PreCoPasswordSchema>

export const SecurityGroupSchema = v.pipe(v.string(), v.regex(/sg-[0-9a-fA-F]{8,17}/))

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const ClusterStateSchema = v.picklist([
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

export type ClusterState = v.InferOutput<typeof ClusterStateSchema>

export const StateMessageSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(300))

export type StateMessage = v.InferOutput<typeof StateMessageSchema>

export const ExternalSubnetMappingSchema = v.record(v.string(), SubnetIdSchema)

export type ExternalSubnetMapping = v.InferOutput<typeof ExternalSubnetMappingSchema>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/vpc-[0-9a-fA-F]/))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const CertSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9+-\/=\s]*/), v.maxCodePoints(5000))

export type Cert = v.InferOutput<typeof CertSchema>

export const CertificatesSchema = v.pipe(
  v.partial(
    v.object({
      ClusterCsr: v.intersect([
        CertSchema,
        v.pipe(
          v.any(),
          v.description(
            "The cluster's certificate signing request (CSR). The CSR exists only when the cluster's state is <code>UNINITIALIZED</code>.",
          ),
        ),
      ]),
      HsmCertificate: v.intersect([
        CertSchema,
        v.pipe(v.any(), v.description('The HSM certificate issued (signed) by the HSM hardware.')),
      ]),
      AwsHardwareCertificate: v.intersect([
        CertSchema,
        v.pipe(
          v.any(),
          v.description('The HSM hardware certificate issued (signed) by AWS CloudHSM.'),
        ),
      ]),
      ManufacturerHardwareCertificate: v.intersect([
        CertSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HSM hardware certificate issued (signed) by the hardware manufacturer.',
          ),
        ),
      ]),
      ClusterCertificate: v.intersect([
        CertSchema,
        v.pipe(
          v.any(),
          v.description(
            "The cluster certificate issued (signed) by the issuing certificate authority (CA) of the cluster's owner.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains one or more certificates or a certificate signing request (CSR).'),
)

export type Certificates = v.InferOutput<typeof CertificatesSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      BackupPolicy: v.intersect([
        BackupPolicySchema,
        v.pipe(v.any(), v.description("The cluster's backup policy.")),
      ]),
      BackupRetentionPolicy: v.intersect([
        BackupRetentionPolicySchema,
        v.pipe(v.any(), v.description('A policy that defines how the service retains backups.')),
      ]),
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description("The cluster's identifier (ID).")),
      ]),
      CreateTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the cluster was created.')),
      ]),
      Hsms: v.intersect([
        HsmsSchema,
        v.pipe(v.any(), v.description('Contains information about the HSMs in the cluster.')),
      ]),
      HsmType: v.intersect([
        HsmTypeSchema,
        v.pipe(v.any(), v.description('The type of HSM that the cluster contains.')),
      ]),
      PreCoPassword: v.intersect([
        PreCoPasswordSchema,
        v.pipe(
          v.any(),
          v.description("The default password for the cluster's Pre-Crypto Officer (PRECO) user."),
        ),
      ]),
      SecurityGroup: v.intersect([
        SecurityGroupSchema,
        v.pipe(v.any(), v.description("The identifier (ID) of the cluster's security group.")),
      ]),
      SourceBackupId: v.intersect([
        BackupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the backup used to create the cluster. This value exists only when the cluster was created from a backup.',
          ),
        ),
      ]),
      State: v.intersect([
        ClusterStateSchema,
        v.pipe(v.any(), v.description("The cluster's state.")),
      ]),
      StateMessage: v.intersect([
        StateMessageSchema,
        v.pipe(v.any(), v.description("A description of the cluster's state.")),
      ]),
      SubnetMapping: v.intersect([
        ExternalSubnetMappingSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map from availability zone to the cluster’s subnet in that availability zone.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the virtual private cloud (VPC) that contains the cluster.',
          ),
        ),
      ]),
      Certificates: v.intersect([
        CertificatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more certificates or a certificate signing request (CSR).',
          ),
        ),
      ]),
      TagList: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster.')),
      ]),
    }),
  ),
  v.description('Contains information about an AWS CloudHSM cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const CreateClusterResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(v.any(), v.description('Information about the cluster that was created.')),
    ]),
  }),
)

export type CreateClusterResponse = v.InferOutput<typeof CreateClusterResponseSchema>

export const SubnetIdsSchema = v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(10))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const CreateClusterRequestSchema = v.object({
  BackupRetentionPolicy: v.optional(
    v.intersect([
      BackupRetentionPolicySchema,
      v.pipe(v.any(), v.description('A policy that defines how the service retains backups.')),
    ]),
  ),
  HsmType: v.intersect([
    HsmTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of HSM to use in the cluster. Currently the only allowed value is <code>hsm1.medium</code>.',
      ),
    ),
  ]),
  SourceBackupId: v.optional(
    v.intersect([
      BackupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier (ID) of the cluster backup to restore. Use this value to restore the cluster from a backup instead of creating a new cluster. To find the backup ID, use <a>DescribeBackups</a>.',
        ),
      ),
    ]),
  ),
  SubnetIds: v.intersect([
    SubnetIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifiers (IDs) of the subnets where you are creating the cluster. You must specify at least one subnet. If you specify multiple subnets, they must meet the following criteria:</p> <ul> <li> <p>All subnets must be in the same virtual private cloud (VPC).</p> </li> <li> <p>You can specify only one subnet per Availability Zone.</p> </li> </ul>',
      ),
    ),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags to apply to the CloudHSM cluster during creation.')),
    ]),
  ),
})

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const CreateHsmResponseSchema = v.partial(
  v.object({
    Hsm: v.intersect([
      HsmSchema,
      v.pipe(v.any(), v.description('Information about the HSM that was created.')),
    ]),
  }),
)

export type CreateHsmResponse = v.InferOutput<typeof CreateHsmResponseSchema>

export const CreateHsmRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The identifier (ID) of the HSM's cluster. To find the cluster ID, use <a>DescribeClusters</a>.",
      ),
    ),
  ]),
  AvailabilityZone: v.intersect([
    ExternalAzSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Availability Zone where you are creating the HSM. To find the cluster's Availability Zones, use <a>DescribeClusters</a>.",
      ),
    ),
  ]),
  IpAddress: v.optional(
    v.intersect([
      IpAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          "The HSM's IP address. If you specify an IP address, use an available address from the subnet that maps to the Availability Zone where you are creating the HSM. If you don't specify an IP address, one is chosen for you from that subnet.",
        ),
      ),
    ]),
  ),
})

export type CreateHsmRequest = v.InferOutput<typeof CreateHsmRequestSchema>

export const BackupStateSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'READY',
  'DELETED',
  'PENDING_DELETION',
])

export type BackupState = v.InferOutput<typeof BackupStateSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const BackupSchema = v.pipe(
  v.object({
    BackupId: v.intersect([
      BackupIdSchema,
      v.pipe(v.any(), v.description('The identifier (ID) of the backup.')),
    ]),
    BackupState: v.optional(
      v.intersect([BackupStateSchema, v.pipe(v.any(), v.description('The state of the backup.'))]),
    ),
    ClusterId: v.optional(
      v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The identifier (ID) of the cluster that was backed up.')),
      ]),
    ),
    CreateTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the backup was created.')),
      ]),
    ),
    CopyTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the backup was copied from a source backup.'),
        ),
      ]),
    ),
    NeverExpires: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
          ),
        ),
      ]),
    ),
    SourceRegion: v.optional(
      v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region that contains the source backup from which the new backup was copied.',
          ),
        ),
      ]),
    ),
    SourceBackup: v.optional(
      v.intersect([
        BackupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the source backup from which the new backup was copied.',
          ),
        ),
      ]),
    ),
    SourceCluster: v.optional(
      v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
          ),
        ),
      ]),
    ),
    DeleteTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the backup will be permanently deleted.'),
        ),
      ]),
    ),
    TagList: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the backup.')),
      ]),
    ),
  }),
  v.description(
    'Contains information about a backup of an AWS CloudHSM cluster. All backup objects contain the <code>BackupId</code>, <code>BackupState</code>, <code>ClusterId</code>, and <code>CreateTimestamp</code> parameters. Backups that were copied into a destination region additionally contain the <code>CopyTimestamp</code>, <code>SourceBackup</code>, <code>SourceCluster</code>, and <code>SourceRegion</code> parameters. A backup that is pending deletion will include the <code>DeleteTimestamp</code> parameter.',
  ),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const DeleteBackupResponseSchema = v.partial(
  v.object({
    Backup: v.intersect([
      BackupSchema,
      v.pipe(v.any(), v.description('Information on the <code>Backup</code> object deleted.')),
    ]),
  }),
)

export type DeleteBackupResponse = v.InferOutput<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = v.object({
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the backup to be deleted. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      ),
    ),
  ]),
})

export type DeleteBackupRequest = v.InferOutput<typeof DeleteBackupRequestSchema>

export const DeleteClusterResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(v.any(), v.description('Information about the cluster that was deleted.')),
    ]),
  }),
)

export type DeleteClusterResponse = v.InferOutput<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier (ID) of the cluster that you are deleting. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
})

export type DeleteClusterRequest = v.InferOutput<typeof DeleteClusterRequestSchema>

export const DeleteHsmResponseSchema = v.partial(
  v.object({
    HsmId: v.intersect([
      HsmIdSchema,
      v.pipe(v.any(), v.description('The identifier (ID) of the HSM that was deleted.')),
    ]),
  }),
)

export type DeleteHsmResponse = v.InferOutput<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier (ID) of the cluster that contains the HSM that you are deleting.',
      ),
    ),
  ]),
  HsmId: v.optional(
    v.intersect([
      HsmIdSchema,
      v.pipe(v.any(), v.description('The identifier (ID) of the HSM that you are deleting.')),
    ]),
  ),
  EniId: v.optional(
    v.intersect([
      EniIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier (ID) of the elastic network interface (ENI) of the HSM that you are deleting.',
        ),
      ),
    ]),
  ),
  EniIp: v.optional(
    v.intersect([
      IpAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP address of the elastic network interface (ENI) of the HSM that you are deleting.',
        ),
      ),
    ]),
  ),
})

export type DeleteHsmRequest = v.InferOutput<typeof DeleteHsmRequestSchema>

export const BackupsSchema = v.array(BackupSchema)

export type Backups = v.InferOutput<typeof BackupsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = v.partial(
  v.object({
    Backups: v.intersect([BackupsSchema, v.pipe(v.any(), v.description('A list of backups.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque string that indicates that the response contains only a subset of backups. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups.',
        ),
      ),
    ]),
  }),
)

export type DescribeBackupsResponse = v.InferOutput<typeof DescribeBackupsResponseSchema>

export const BackupsMaxSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type BackupsMaxSize = v.InferOutput<typeof BackupsMaxSizeSchema>

export const StringsSchema = v.array(StringSchema)

export type Strings = v.InferOutput<typeof StringsSchema>

export const FiltersSchema = v.record(v.string(), StringsSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const DescribeBackupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value that you received in the previous response. Use this value to get more backups.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      BackupsMaxSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of backups to return in the response. When there are more backups than the number you specify, the response contains a <code>NextToken</code> value.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
        ),
      ),
    ]),
    SortAscending: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Designates whether or not to sort the return backups by ascending chronological order of generation.',
        ),
      ),
    ]),
  }),
)

export type DescribeBackupsRequest = v.InferOutput<typeof DescribeBackupsRequestSchema>

export const ClustersSchema = v.array(ClusterSchema)

export type Clusters = v.InferOutput<typeof ClustersSchema>

export const DescribeClustersResponseSchema = v.partial(
  v.object({
    Clusters: v.intersect([ClustersSchema, v.pipe(v.any(), v.description('A list of clusters.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque string that indicates that the response contains only a subset of clusters. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters.',
        ),
      ),
    ]),
  }),
)

export type DescribeClustersResponse = v.InferOutput<typeof DescribeClustersResponseSchema>

export const ClustersMaxSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))

export type ClustersMaxSize = v.InferOutput<typeof ClustersMaxSizeSchema>

export const DescribeClustersRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value that you received in the previous response. Use this value to get more clusters.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ClustersMaxSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of clusters to return in the response. When there are more clusters than the number you specify, the response contains a <code>NextToken</code> value.',
        ),
      ),
    ]),
  }),
)

export type DescribeClustersRequest = v.InferOutput<typeof DescribeClustersRequestSchema>

export const InitializeClusterResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      ClusterStateSchema,
      v.pipe(v.any(), v.description("The cluster's state.")),
    ]),
    StateMessage: v.intersect([
      StateMessageSchema,
      v.pipe(v.any(), v.description("A description of the cluster's state.")),
    ]),
  }),
)

export type InitializeClusterResponse = v.InferOutput<typeof InitializeClusterResponseSchema>

export const InitializeClusterRequestSchema = v.object({
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier (ID) of the cluster that you are claiming. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
  SignedCert: v.intersect([
    CertSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster certificate issued (signed) by your issuing certificate authority (CA). The certificate must be in PEM format and can contain a maximum of 5000 characters.',
      ),
    ),
  ]),
  TrustAnchor: v.intersect([
    CertSchema,
    v.pipe(
      v.any(),
      v.description(
        'The issuing certificate of the issuing certificate authority (CA) that issued (signed) the cluster certificate. You must use a self-signed certificate. The certificate used to sign the HSM CSR must be directly available, and thus must be the root certificate. The certificate must be in PEM format and can contain a maximum of 5000 characters.',
      ),
    ),
  ]),
})

export type InitializeClusterRequest = v.InferOutput<typeof InitializeClusterRequestSchema>

export const ListTagsResponseSchema = v.object({
  TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tags.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque string that indicates that the response contains only a subset of tags. Use this value in a subsequent <code>ListTags</code> request to get more tags.',
        ),
      ),
    ]),
  ),
})

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ResourceIdSchema = v.pipe(v.string(), v.regex(/(?:cluster|backup)-[2-7a-zA-Z]{11,16}/))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const MaxSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxSize = v.InferOutput<typeof MaxSizeSchema>

export const ListTagsRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>NextToken</code> value that you received in the previous response. Use this value to get more tags.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of tags to return in the response. When there are more tags than the number you specify, the response contains a <code>NextToken</code> value.',
        ),
      ),
    ]),
  ),
})

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const ModifyBackupAttributesResponseSchema = v.partial(v.object({ Backup: BackupSchema }))

export type ModifyBackupAttributesResponse = v.InferOutput<
  typeof ModifyBackupAttributesResponseSchema
>

export const ModifyBackupAttributesRequestSchema = v.object({
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier (ID) of the backup to modify. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      ),
    ),
  ]),
  NeverExpires: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
      ),
    ),
  ]),
})

export type ModifyBackupAttributesRequest = v.InferOutput<
  typeof ModifyBackupAttributesRequestSchema
>

export const ModifyClusterResponseSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ModifyClusterResponse = v.InferOutput<typeof ModifyClusterResponseSchema>

export const ModifyClusterRequestSchema = v.object({
  BackupRetentionPolicy: v.intersect([
    BackupRetentionPolicySchema,
    v.pipe(v.any(), v.description('A policy that defines how the service retains backups.')),
  ]),
  ClusterId: v.intersect([
    ClusterIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier (ID) of the cluster that you want to modify. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
})

export type ModifyClusterRequest = v.InferOutput<typeof ModifyClusterRequestSchema>

export const RestoreBackupResponseSchema = v.partial(
  v.object({
    Backup: v.intersect([
      BackupSchema,
      v.pipe(v.any(), v.description('Information on the <code>Backup</code> object created.')),
    ]),
  }),
)

export type RestoreBackupResponse = v.InferOutput<typeof RestoreBackupResponseSchema>

export const RestoreBackupRequestSchema = v.object({
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the backup to be restored. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
      ),
    ),
  ]),
})

export type RestoreBackupRequest = v.InferOutput<typeof RestoreBackupRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster identifier (ID) for the cluster that you are tagging. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
  TagList: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('A list of one or more tags.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster identifier (ID) for the cluster whose tags you are removing. To find the cluster ID, use <a>DescribeClusters</a>.',
      ),
    ),
  ]),
  TagKeyList: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of one or more tag keys for the tags that you are removing. Specify only the tag keys, not the tag values.',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const FieldSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))

export type Field = v.InferOutput<typeof FieldSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetBaldrApiServiceCopyBackupToRegionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.CopyBackupToRegion'),
  }),
  json: CopyBackupToRegionRequestSchema,
  response: CopyBackupToRegionResponseSchema,
})

export const postXAmzTargetBaldrApiServiceCreateClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.CreateCluster'),
  }),
  json: CreateClusterRequestSchema,
  response: CreateClusterResponseSchema,
})

export const postXAmzTargetBaldrApiServiceCreateHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.CreateHsm'),
  }),
  json: CreateHsmRequestSchema,
  response: CreateHsmResponseSchema,
})

export const postXAmzTargetBaldrApiServiceDeleteBackupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.DeleteBackup'),
  }),
  json: DeleteBackupRequestSchema,
  response: DeleteBackupResponseSchema,
})

export const postXAmzTargetBaldrApiServiceDeleteClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.DeleteCluster'),
  }),
  json: DeleteClusterRequestSchema,
  response: DeleteClusterResponseSchema,
})

export const postXAmzTargetBaldrApiServiceDeleteHsmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.DeleteHsm'),
  }),
  json: DeleteHsmRequestSchema,
  response: DeleteHsmResponseSchema,
})

export const postXAmzTargetBaldrApiServiceDescribeBackupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.DescribeBackups'),
  }),
  json: DescribeBackupsRequestSchema,
  response: DescribeBackupsResponseSchema,
})

export const postXAmzTargetBaldrApiServiceDescribeClustersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.DescribeClusters'),
  }),
  json: DescribeClustersRequestSchema,
  response: DescribeClustersResponseSchema,
})

export const postXAmzTargetBaldrApiServiceInitializeClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.InitializeCluster'),
  }),
  json: InitializeClusterRequestSchema,
  response: InitializeClusterResponseSchema,
})

export const postXAmzTargetBaldrApiServiceListTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetBaldrApiServiceModifyBackupAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.ModifyBackupAttributes'),
  }),
  json: ModifyBackupAttributesRequestSchema,
  response: ModifyBackupAttributesResponseSchema,
})

export const postXAmzTargetBaldrApiServiceModifyClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.ModifyCluster'),
  }),
  json: ModifyClusterRequestSchema,
  response: ModifyClusterResponseSchema,
})

export const postXAmzTargetBaldrApiServiceRestoreBackupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.RestoreBackup'),
  }),
  json: RestoreBackupRequestSchema,
  response: RestoreBackupResponseSchema,
})

export const postXAmzTargetBaldrApiServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetBaldrApiServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('BaldrApiService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
