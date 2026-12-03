import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const RegionSchema = type('string').and(
  /[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d/,
)

export type Region = typeof RegionSchema.infer

export const BackupIdSchema = type('string').and(/backup-[2-7a-zA-Z]{11,16}/)

export type BackupId = typeof BackupIdSchema.infer

export const ClusterIdSchema = type('string').and(/cluster-[2-7a-zA-Z]{11,16}/)

export type ClusterId = typeof ClusterIdSchema.infer

export const DestinationBackupSchema = type({
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when both the source backup was created.'),
  ),
  'SourceRegion?': type(RegionSchema).and(
    type('unknown').describe(
      'The AWS region that contains the source backup from which the new backup was copied.',
    ),
  ),
  'SourceBackup?': type(BackupIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the source backup from which the new backup was copied.',
    ),
  ),
  'SourceCluster?': type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
    ),
  ),
}).describe(
  'Contains information about the backup that will be copied and created by the <a>CopyBackupToRegion</a> operation.',
)

export type DestinationBackup = typeof DestinationBackupSchema.infer

export const CopyBackupToRegionResponseSchema = type({
  'DestinationBackup?': type(DestinationBackupSchema).and(
    type('unknown').describe(
      '<p>Information on the backup that will be copied to the destination region, including CreateTimestamp, SourceBackup, SourceCluster, and Source Region. CreateTimestamp of the destination backup will be the same as that of the source backup.</p> <p>You will need to use the <code>sourceBackupID</code> returned in this operation to use the <a>DescribeBackups</a> operation on the backup that will be copied to the destination region.</p>',
    ),
  ),
})

export type CopyBackupToRegionResponse = typeof CopyBackupToRegionResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Contains a tag. A tag is a key-value pair.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const CopyBackupToRegionRequestSchema = type({
  DestinationRegion: type(RegionSchema).and(
    type('unknown').describe(
      'The AWS region that will contain your copied CloudHSM cluster backup.',
    ),
  ),
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(
      'The ID of the backup that will be copied to the destination region. ',
    ),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to apply to the destination backup during creation. If you specify tags, only these tags will be applied to the destination backup. If you do not specify tags, the service copies tags from the source backup to the destination backup.',
    ),
  ),
})

export type CopyBackupToRegionRequest = typeof CopyBackupToRegionRequestSchema.infer

export const CloudHsmAccessDeniedExceptionSchema = type('unknown')

export type CloudHsmAccessDeniedException = typeof CloudHsmAccessDeniedExceptionSchema.infer

export const CloudHsmInternalFailureExceptionSchema = type('unknown')

export type CloudHsmInternalFailureException = typeof CloudHsmInternalFailureExceptionSchema.infer

export const CloudHsmInvalidRequestExceptionSchema = type('unknown')

export type CloudHsmInvalidRequestException = typeof CloudHsmInvalidRequestExceptionSchema.infer

export const CloudHsmResourceNotFoundExceptionSchema = type('unknown')

export type CloudHsmResourceNotFoundException = typeof CloudHsmResourceNotFoundExceptionSchema.infer

export const CloudHsmServiceExceptionSchema = type('unknown')

export type CloudHsmServiceException = typeof CloudHsmServiceExceptionSchema.infer

export const CloudHsmTagExceptionSchema = type('unknown')

export type CloudHsmTagException = typeof CloudHsmTagExceptionSchema.infer

export const BackupPolicySchema = type("'DEFAULT'")

export type BackupPolicy = typeof BackupPolicySchema.infer

export const BackupRetentionTypeSchema = type("'DAYS'")

export type BackupRetentionType = typeof BackupRetentionTypeSchema.infer

export const BackupRetentionValueSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type BackupRetentionValue = typeof BackupRetentionValueSchema.infer

export const BackupRetentionPolicySchema = type({
  'Type?': type(BackupRetentionTypeSchema).and(
    type('unknown').describe(
      'The type of backup retention policy. For the <code>DAYS</code> type, the value is the number of days to retain backups.',
    ),
  ),
  'Value?': type(BackupRetentionValueSchema).and(
    type('unknown').describe('Use a value between 7 - 379.'),
  ),
}).describe('A policy that defines the number of days to retain backups.')

export type BackupRetentionPolicy = typeof BackupRetentionPolicySchema.infer

export const ExternalAzSchema = type('string').and(
  /[a-z]{2}(-(gov))?-(east|west|north|south|central){1,2}-\d[a-z]/,
)

export type ExternalAz = typeof ExternalAzSchema.infer

export const SubnetIdSchema = type('string').and(/subnet-[0-9a-fA-F]{8,17}/)

export type SubnetId = typeof SubnetIdSchema.infer

export const EniIdSchema = type('string').and(/eni-[0-9a-fA-F]{8,17}/)

export type EniId = typeof EniIdSchema.infer

export const IpAddressSchema = type('string').and(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)

export type IpAddress = typeof IpAddressSchema.infer

export const HsmIdSchema = type('string').and(/hsm-[2-7a-zA-Z]{11,16}/)

export type HsmId = typeof HsmIdSchema.infer

export const HsmStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'ACTIVE' | 'DEGRADED' | 'DELETE_IN_PROGRESS' | 'DELETED'",
)

export type HsmState = typeof HsmStateSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const HsmSchema = type({
  'AvailabilityZone?': type(ExternalAzSchema).and(
    type('unknown').describe('The Availability Zone that contains the HSM.'),
  ),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe('The identifier (ID) of the cluster that contains the HSM.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe("The subnet that contains the HSM's elastic network interface (ENI)."),
  ),
  'EniId?': type(EniIdSchema).and(
    type('unknown').describe("The identifier (ID) of the HSM's elastic network interface (ENI)."),
  ),
  'EniIp?': type(IpAddressSchema).and(
    type('unknown').describe("The IP address of the HSM's elastic network interface (ENI)."),
  ),
  HsmId: type(HsmIdSchema).and(type('unknown').describe("The HSM's identifier (ID).")),
  'State?': type(HsmStateSchema).and(type('unknown').describe("The HSM's state.")),
  'StateMessage?': type(StringSchema).and(
    type('unknown').describe("A description of the HSM's state."),
  ),
}).describe(
  'Contains information about a hardware security module (HSM) in an AWS CloudHSM cluster.',
)

export type Hsm = typeof HsmSchema.infer

export const HsmsSchema = type(HsmSchema).array()

export type Hsms = typeof HsmsSchema.infer

export const HsmTypeSchema = type('string').and(/(hsm1\.medium)/)

export type HsmType = typeof HsmTypeSchema.infer

export const PreCoPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type PreCoPassword = typeof PreCoPasswordSchema.infer

export const SecurityGroupSchema = type('string').and(/sg-[0-9a-fA-F]{8,17}/)

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const ClusterStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'UNINITIALIZED' | 'INITIALIZE_IN_PROGRESS' | 'INITIALIZED' | 'ACTIVE' | 'UPDATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'DEGRADED'",
)

export type ClusterState = typeof ClusterStateSchema.infer

export const StateMessageSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type StateMessage = typeof StateMessageSchema.infer

export const ExternalSubnetMappingSchema = type({ '[string]': SubnetIdSchema })

export type ExternalSubnetMapping = typeof ExternalSubnetMappingSchema.infer

export const VpcIdSchema = type('string').and(/vpc-[0-9a-fA-F]/)

export type VpcId = typeof VpcIdSchema.infer

export const CertSchema = type('string')
  .and(/[a-zA-Z0-9+-\/=\s]*/)
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type Cert = typeof CertSchema.infer

export const CertificatesSchema = type({
  'ClusterCsr?': type(CertSchema).and(
    type('unknown').describe(
      "The cluster's certificate signing request (CSR). The CSR exists only when the cluster's state is <code>UNINITIALIZED</code>.",
    ),
  ),
  'HsmCertificate?': type(CertSchema).and(
    type('unknown').describe('The HSM certificate issued (signed) by the HSM hardware.'),
  ),
  'AwsHardwareCertificate?': type(CertSchema).and(
    type('unknown').describe('The HSM hardware certificate issued (signed) by AWS CloudHSM.'),
  ),
  'ManufacturerHardwareCertificate?': type(CertSchema).and(
    type('unknown').describe(
      'The HSM hardware certificate issued (signed) by the hardware manufacturer.',
    ),
  ),
  'ClusterCertificate?': type(CertSchema).and(
    type('unknown').describe(
      "The cluster certificate issued (signed) by the issuing certificate authority (CA) of the cluster's owner.",
    ),
  ),
}).describe('Contains one or more certificates or a certificate signing request (CSR).')

export type Certificates = typeof CertificatesSchema.infer

export const ClusterSchema = type({
  'BackupPolicy?': type(BackupPolicySchema).and(
    type('unknown').describe("The cluster's backup policy."),
  ),
  'BackupRetentionPolicy?': type(BackupRetentionPolicySchema).and(
    type('unknown').describe('A policy that defines how the service retains backups.'),
  ),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe("The cluster's identifier (ID)."),
  ),
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the cluster was created.'),
  ),
  'Hsms?': type(HsmsSchema).and(
    type('unknown').describe('Contains information about the HSMs in the cluster.'),
  ),
  'HsmType?': type(HsmTypeSchema).and(
    type('unknown').describe('The type of HSM that the cluster contains.'),
  ),
  'PreCoPassword?': type(PreCoPasswordSchema).and(
    type('unknown').describe(
      "The default password for the cluster's Pre-Crypto Officer (PRECO) user.",
    ),
  ),
  'SecurityGroup?': type(SecurityGroupSchema).and(
    type('unknown').describe("The identifier (ID) of the cluster's security group."),
  ),
  'SourceBackupId?': type(BackupIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the backup used to create the cluster. This value exists only when the cluster was created from a backup.',
    ),
  ),
  'State?': type(ClusterStateSchema).and(type('unknown').describe("The cluster's state.")),
  'StateMessage?': type(StateMessageSchema).and(
    type('unknown').describe("A description of the cluster's state."),
  ),
  'SubnetMapping?': type(ExternalSubnetMappingSchema).and(
    type('unknown').describe(
      'A map from availability zone to the cluster’s subnet in that availability zone.',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the virtual private cloud (VPC) that contains the cluster.',
    ),
  ),
  'Certificates?': type(CertificatesSchema).and(
    type('unknown').describe(
      'Contains one or more certificates or a certificate signing request (CSR).',
    ),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The list of tags for the cluster.'),
  ),
}).describe('Contains information about an AWS CloudHSM cluster.')

export type Cluster = typeof ClusterSchema.infer

export const CreateClusterResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('Information about the cluster that was created.'),
  ),
})

export type CreateClusterResponse = typeof CreateClusterResponseSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('1 <= unknown[] <= 10'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const CreateClusterRequestSchema = type({
  'BackupRetentionPolicy?': type(BackupRetentionPolicySchema).and(
    type('unknown').describe('A policy that defines how the service retains backups.'),
  ),
  HsmType: type(HsmTypeSchema).and(
    type('unknown').describe(
      'The type of HSM to use in the cluster. Currently the only allowed value is <code>hsm1.medium</code>.',
    ),
  ),
  'SourceBackupId?': type(BackupIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster backup to restore. Use this value to restore the cluster from a backup instead of creating a new cluster. To find the backup ID, use <a>DescribeBackups</a>.',
    ),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      '<p>The identifiers (IDs) of the subnets where you are creating the cluster. You must specify at least one subnet. If you specify multiple subnets, they must meet the following criteria:</p> <ul> <li> <p>All subnets must be in the same virtual private cloud (VPC).</p> </li> <li> <p>You can specify only one subnet per Availability Zone.</p> </li> </ul>',
    ),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('Tags to apply to the CloudHSM cluster during creation.'),
  ),
})

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const CreateHsmResponseSchema = type({
  'Hsm?': type(HsmSchema).and(
    type('unknown').describe('Information about the HSM that was created.'),
  ),
})

export type CreateHsmResponse = typeof CreateHsmResponseSchema.infer

export const CreateHsmRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      "The identifier (ID) of the HSM's cluster. To find the cluster ID, use <a>DescribeClusters</a>.",
    ),
  ),
  AvailabilityZone: type(ExternalAzSchema).and(
    type('unknown').describe(
      "The Availability Zone where you are creating the HSM. To find the cluster's Availability Zones, use <a>DescribeClusters</a>.",
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      "The HSM's IP address. If you specify an IP address, use an available address from the subnet that maps to the Availability Zone where you are creating the HSM. If you don't specify an IP address, one is chosen for you from that subnet.",
    ),
  ),
})

export type CreateHsmRequest = typeof CreateHsmRequestSchema.infer

export const BackupStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'READY' | 'DELETED' | 'PENDING_DELETION'",
)

export type BackupState = typeof BackupStateSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const BackupSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe('The identifier (ID) of the backup.'),
  ),
  'BackupState?': type(BackupStateSchema).and(type('unknown').describe('The state of the backup.')),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe('The identifier (ID) of the cluster that was backed up.'),
  ),
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the backup was created.'),
  ),
  'CopyTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the backup was copied from a source backup.'),
  ),
  'NeverExpires?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
    ),
  ),
  'SourceRegion?': type(RegionSchema).and(
    type('unknown').describe(
      'The AWS Region that contains the source backup from which the new backup was copied.',
    ),
  ),
  'SourceBackup?': type(BackupIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the source backup from which the new backup was copied.',
    ),
  ),
  'SourceCluster?': type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster containing the source backup from which the new backup was copied.',
    ),
  ),
  'DeleteTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the backup will be permanently deleted.'),
  ),
  'TagList?': type(TagListSchema).and(type('unknown').describe('The list of tags for the backup.')),
}).describe(
  'Contains information about a backup of an AWS CloudHSM cluster. All backup objects contain the <code>BackupId</code>, <code>BackupState</code>, <code>ClusterId</code>, and <code>CreateTimestamp</code> parameters. Backups that were copied into a destination region additionally contain the <code>CopyTimestamp</code>, <code>SourceBackup</code>, <code>SourceCluster</code>, and <code>SourceRegion</code> parameters. A backup that is pending deletion will include the <code>DeleteTimestamp</code> parameter.',
)

export type Backup = typeof BackupSchema.infer

export const DeleteBackupResponseSchema = type({
  'Backup?': type(BackupSchema).and(
    type('unknown').describe('Information on the <code>Backup</code> object deleted.'),
  ),
})

export type DeleteBackupResponse = typeof DeleteBackupResponseSchema.infer

export const DeleteBackupRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(
      'The ID of the backup to be deleted. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
    ),
  ),
})

export type DeleteBackupRequest = typeof DeleteBackupRequestSchema.infer

export const DeleteClusterResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('Information about the cluster that was deleted.'),
  ),
})

export type DeleteClusterResponse = typeof DeleteClusterResponseSchema.infer

export const DeleteClusterRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster that you are deleting. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
})

export type DeleteClusterRequest = typeof DeleteClusterRequestSchema.infer

export const DeleteHsmResponseSchema = type({
  'HsmId?': type(HsmIdSchema).and(
    type('unknown').describe('The identifier (ID) of the HSM that was deleted.'),
  ),
})

export type DeleteHsmResponse = typeof DeleteHsmResponseSchema.infer

export const DeleteHsmRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster that contains the HSM that you are deleting.',
    ),
  ),
  'HsmId?': type(HsmIdSchema).and(
    type('unknown').describe('The identifier (ID) of the HSM that you are deleting.'),
  ),
  'EniId?': type(EniIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the elastic network interface (ENI) of the HSM that you are deleting.',
    ),
  ),
  'EniIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the elastic network interface (ENI) of the HSM that you are deleting.',
    ),
  ),
})

export type DeleteHsmRequest = typeof DeleteHsmRequestSchema.infer

export const BackupsSchema = type(BackupSchema).array()

export type Backups = typeof BackupsSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeBackupsResponseSchema = type({
  'Backups?': type(BackupsSchema).and(type('unknown').describe('A list of backups.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates that the response contains only a subset of backups. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups.',
    ),
  ),
})

export type DescribeBackupsResponse = typeof DescribeBackupsResponseSchema.infer

export const BackupsMaxSizeSchema = type('number.integer >= 1 & number.integer <= 50')

export type BackupsMaxSize = typeof BackupsMaxSizeSchema.infer

export const StringsSchema = type(StringSchema).array()

export type Strings = typeof StringsSchema.infer

export const FiltersSchema = type({ '[string]': StringsSchema })

export type Filters = typeof FiltersSchema.infer

export const DescribeBackupsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value that you received in the previous response. Use this value to get more backups.',
    ),
  ),
  'MaxResults?': type(BackupsMaxSizeSchema).and(
    type('unknown').describe(
      'The maximum number of backups to return in the response. When there are more backups than the number you specify, the response contains a <code>NextToken</code> value.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
    ),
  ),
  'SortAscending?': type(BooleanSchema).and(
    type('unknown').describe(
      'Designates whether or not to sort the return backups by ascending chronological order of generation.',
    ),
  ),
})

export type DescribeBackupsRequest = typeof DescribeBackupsRequestSchema.infer

export const ClustersSchema = type(ClusterSchema).array()

export type Clusters = typeof ClustersSchema.infer

export const DescribeClustersResponseSchema = type({
  'Clusters?': type(ClustersSchema).and(type('unknown').describe('A list of clusters.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates that the response contains only a subset of clusters. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters.',
    ),
  ),
})

export type DescribeClustersResponse = typeof DescribeClustersResponseSchema.infer

export const ClustersMaxSizeSchema = type('number.integer >= 1 & number.integer <= 25')

export type ClustersMaxSize = typeof ClustersMaxSizeSchema.infer

export const DescribeClustersRequestSchema = type({
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value that you received in the previous response. Use this value to get more clusters.',
    ),
  ),
  'MaxResults?': type(ClustersMaxSizeSchema).and(
    type('unknown').describe(
      'The maximum number of clusters to return in the response. When there are more clusters than the number you specify, the response contains a <code>NextToken</code> value.',
    ),
  ),
})

export type DescribeClustersRequest = typeof DescribeClustersRequestSchema.infer

export const InitializeClusterResponseSchema = type({
  'State?': type(ClusterStateSchema).and(type('unknown').describe("The cluster's state.")),
  'StateMessage?': type(StateMessageSchema).and(
    type('unknown').describe("A description of the cluster's state."),
  ),
})

export type InitializeClusterResponse = typeof InitializeClusterResponseSchema.infer

export const InitializeClusterRequestSchema = type({
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster that you are claiming. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
  SignedCert: type(CertSchema).and(
    type('unknown').describe(
      'The cluster certificate issued (signed) by your issuing certificate authority (CA). The certificate must be in PEM format and can contain a maximum of 5000 characters.',
    ),
  ),
  TrustAnchor: type(CertSchema).and(
    type('unknown').describe(
      'The issuing certificate of the issuing certificate authority (CA) that issued (signed) the cluster certificate. You must use a self-signed certificate. The certificate used to sign the HSM CSR must be directly available, and thus must be the root certificate. The certificate must be in PEM format and can contain a maximum of 5000 characters.',
    ),
  ),
})

export type InitializeClusterRequest = typeof InitializeClusterRequestSchema.infer

export const ListTagsResponseSchema = type({
  TagList: type(TagListSchema).and(type('unknown').describe('A list of tags.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates that the response contains only a subset of tags. Use this value in a subsequent <code>ListTags</code> request to get more tags.',
    ),
  ),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ResourceIdSchema = type('string').and(/(?:cluster|backup)-[2-7a-zA-Z]{11,16}/)

export type ResourceId = typeof ResourceIdSchema.infer

export const MaxSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxSize = typeof MaxSizeSchema.infer

export const ListTagsRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>NextToken</code> value that you received in the previous response. Use this value to get more tags.',
    ),
  ),
  'MaxResults?': type(MaxSizeSchema).and(
    type('unknown').describe(
      'The maximum number of tags to return in the response. When there are more tags than the number you specify, the response contains a <code>NextToken</code> value.',
    ),
  ),
})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const ModifyBackupAttributesResponseSchema = type({ 'Backup?': BackupSchema })

export type ModifyBackupAttributesResponse = typeof ModifyBackupAttributesResponseSchema.infer

export const ModifyBackupAttributesRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the backup to modify. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
    ),
  ),
  NeverExpires: type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the service should exempt a backup from the retention policy for the cluster. <code>True</code> exempts a backup from the retention policy. <code>False</code> means the service applies the backup retention policy defined at the cluster.',
    ),
  ),
})

export type ModifyBackupAttributesRequest = typeof ModifyBackupAttributesRequestSchema.infer

export const ModifyClusterResponseSchema = type({ 'Cluster?': ClusterSchema })

export type ModifyClusterResponse = typeof ModifyClusterResponseSchema.infer

export const ModifyClusterRequestSchema = type({
  BackupRetentionPolicy: type(BackupRetentionPolicySchema).and(
    type('unknown').describe('A policy that defines how the service retains backups.'),
  ),
  ClusterId: type(ClusterIdSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the cluster that you want to modify. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
})

export type ModifyClusterRequest = typeof ModifyClusterRequestSchema.infer

export const RestoreBackupResponseSchema = type({
  'Backup?': type(BackupSchema).and(
    type('unknown').describe('Information on the <code>Backup</code> object created.'),
  ),
})

export type RestoreBackupResponse = typeof RestoreBackupResponseSchema.infer

export const RestoreBackupRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(
      'The ID of the backup to be restored. To find the ID of a backup, use the <a>DescribeBackups</a> operation.',
    ),
  ),
})

export type RestoreBackupRequest = typeof RestoreBackupRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The cluster identifier (ID) for the cluster that you are tagging. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
  TagList: type(TagListSchema).and(type('unknown').describe('A list of one or more tags.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The cluster identifier (ID) for the cluster whose tags you are removing. To find the cluster ID, use <a>DescribeClusters</a>.',
    ),
  ),
  TagKeyList: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of one or more tag keys for the tags that you are removing. Specify only the tag keys, not the tag values.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const FieldSchema = type('string').and(/[a-zA-Z0-9_-]+/)

export type Field = typeof FieldSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetBaldrApiServiceCopyBackupToRegionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.CopyBackupToRegion'",
    })['~standard'],
  },
  json: { '~standard': CopyBackupToRegionRequestSchema['~standard'] },
  response: { '~standard': CopyBackupToRegionResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceCreateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.CreateCluster'",
    })['~standard'],
  },
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': CreateClusterResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceCreateHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.CreateHsm'",
    })['~standard'],
  },
  json: { '~standard': CreateHsmRequestSchema['~standard'] },
  response: { '~standard': CreateHsmResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceDeleteBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.DeleteBackup'",
    })['~standard'],
  },
  json: { '~standard': DeleteBackupRequestSchema['~standard'] },
  response: { '~standard': DeleteBackupResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceDeleteClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.DeleteCluster'",
    })['~standard'],
  },
  json: { '~standard': DeleteClusterRequestSchema['~standard'] },
  response: { '~standard': DeleteClusterResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceDeleteHsmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.DeleteHsm'",
    })['~standard'],
  },
  json: { '~standard': DeleteHsmRequestSchema['~standard'] },
  response: { '~standard': DeleteHsmResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceDescribeBackupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.DescribeBackups'",
    })['~standard'],
  },
  json: { '~standard': DescribeBackupsRequestSchema['~standard'] },
  response: { '~standard': DescribeBackupsResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceDescribeClustersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.DescribeClusters'",
    })['~standard'],
  },
  json: { '~standard': DescribeClustersRequestSchema['~standard'] },
  response: { '~standard': DescribeClustersResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceInitializeClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.InitializeCluster'",
    })['~standard'],
  },
  json: { '~standard': InitializeClusterRequestSchema['~standard'] },
  response: { '~standard': InitializeClusterResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceListTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.ListTags'",
    })['~standard'],
  },
  json: { '~standard': ListTagsRequestSchema['~standard'] },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceModifyBackupAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.ModifyBackupAttributes'",
    })['~standard'],
  },
  json: { '~standard': ModifyBackupAttributesRequestSchema['~standard'] },
  response: { '~standard': ModifyBackupAttributesResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceModifyClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.ModifyCluster'",
    })['~standard'],
  },
  json: { '~standard': ModifyClusterRequestSchema['~standard'] },
  response: { '~standard': ModifyClusterResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceRestoreBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.RestoreBackup'",
    })['~standard'],
  },
  json: { '~standard': RestoreBackupRequestSchema['~standard'] },
  response: { '~standard': RestoreBackupResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetBaldrApiServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'BaldrApiService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
